mod revisions;

use std::{env, net::SocketAddr, str::FromStr};

use axum::{Json, Router, routing::get};
use serde::Serialize;
use sqlx::{
    SqlitePool,
    sqlite::{SqliteConnectOptions, SqliteJournalMode, SqlitePoolOptions},
};

#[derive(Serialize)]
struct Health {
    status: &'static str,
}

async fn health() -> Json<Health> {
    Json(Health { status: "ok" })
}

fn app(pool: SqlitePool) -> Router {
    Router::new()
        .route("/health", get(health))
        .merge(revisions::routes())
        .with_state(pool)
}

async fn connect(url: &str) -> Result<SqlitePool, sqlx::Error> {
    let options = SqliteConnectOptions::from_str(url)?
        .create_if_missing(true)
        .foreign_keys(true)
        .journal_mode(SqliteJournalMode::Wal);
    let pool = SqlitePoolOptions::new().connect_with(options).await?;
    sqlx::migrate!().run(&pool).await?;
    Ok(pool)
}

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let address: SocketAddr = env::var("API_ADDR")
        .unwrap_or_else(|_| "127.0.0.1:3001".to_owned())
        .parse()?;
    let database_url =
        env::var("DATABASE_URL").unwrap_or_else(|_| "sqlite://rcds.sqlite3".to_owned());
    let pool = connect(&database_url).await?;
    let listener = tokio::net::TcpListener::bind(address).await?;
    println!("API listening on http://{}", listener.local_addr()?);
    axum::serve(listener, app(pool)).await?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use axum::{
        Router,
        body::{Body, to_bytes},
        http::{Request, StatusCode, header},
    };
    use serde_json::{Value, json};
    use sqlx::sqlite::SqlitePoolOptions;
    use tower::ServiceExt;

    use super::app;

    async fn test_app() -> Router {
        let pool = SqlitePoolOptions::new()
            .max_connections(1)
            .connect("sqlite::memory:")
            .await
            .unwrap();
        sqlx::migrate!().run(&pool).await.unwrap();
        app(pool)
    }

    async fn send(
        app: &Router,
        method: &str,
        uri: &str,
        body: Option<Value>,
    ) -> (StatusCode, Value) {
        let request = Request::builder().method(method).uri(uri);
        let request = match body {
            Some(body) => request
                .header(header::CONTENT_TYPE, "application/json")
                .body(Body::from(body.to_string())),
            None => request.body(Body::empty()),
        }
        .unwrap();
        let response = app.clone().oneshot(request).await.unwrap();
        let status = response.status();
        let bytes = to_bytes(response.into_body(), 1 << 20).await.unwrap();
        let value = if bytes.is_empty() {
            Value::Null
        } else {
            serde_json::from_slice(&bytes).unwrap()
        };
        (status, value)
    }

    const DOC: &str = "/sites/bayern/documents/navigation";

    #[tokio::test]
    async fn health_reports_ok_as_json() {
        let response = test_app()
            .await
            .oneshot(Request::get("/health").body(Body::empty()).unwrap())
            .await
            .unwrap();

        assert_eq!(response.status(), StatusCode::OK);
        assert_eq!(response.headers()[header::CONTENT_TYPE], "application/json");
        let body = to_bytes(response.into_body(), 128).await.unwrap();
        assert_eq!(body.as_ref(), br#"{"status":"ok"}"#);
    }

    #[tokio::test]
    async fn keeps_every_state_and_skips_unchanged_saves() {
        let app = test_app().await;
        let revisions = format!("{DOC}/revisions");

        let (status, first) = send(&app, "POST", &revisions, Some(json!({"data": {"v": 1}}))).await;
        assert_eq!(status, StatusCode::CREATED);
        let (status, again) = send(&app, "POST", &revisions, Some(json!({"data": {"v": 1}}))).await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(again["id"], first["id"]);
        let (status, second) =
            send(&app, "POST", &revisions, Some(json!({"data": {"v": 2}}))).await;
        assert_eq!(status, StatusCode::CREATED);

        let (_, list) = send(&app, "GET", &revisions, None).await;
        let ids: Vec<_> = list
            .as_array()
            .unwrap()
            .iter()
            .map(|r| r["id"].clone())
            .collect();
        assert_eq!(ids, vec![second["id"].clone(), first["id"].clone()]);

        let (_, latest) = send(&app, "GET", &format!("{revisions}/latest"), None).await;
        assert_eq!(latest["data"], json!({"v": 2}));

        let (status, other_site) = send(
            &app,
            "GET",
            "/sites/tum/documents/navigation/revisions",
            None,
        )
        .await;
        assert_eq!(status, StatusCode::OK);
        assert_eq!(other_site, json!([]));
    }

    #[tokio::test]
    async fn restoring_appends_a_copy_of_an_earlier_revision() {
        let app = test_app().await;
        let revisions = format!("{DOC}/revisions");
        let (_, first) = send(&app, "POST", &revisions, Some(json!({"data": {"v": 1}}))).await;
        send(&app, "POST", &revisions, Some(json!({"data": {"v": 2}}))).await;

        let (status, restored) = send(
            &app,
            "POST",
            &format!("{revisions}/{}/restore", first["id"]),
            None,
        )
        .await;
        assert_eq!(status, StatusCode::CREATED);
        assert_eq!(restored["data"], json!({"v": 1}));
        assert_eq!(restored["restoredFrom"], first["id"]);

        let (_, list) = send(&app, "GET", &revisions, None).await;
        assert_eq!(list.as_array().unwrap().len(), 3);
    }

    #[tokio::test]
    async fn the_latest_publication_is_live() {
        let app = test_app().await;
        let revisions = format!("{DOC}/revisions");
        let publications = format!("{DOC}/publications");
        let published = format!("{DOC}/published");

        let (status, _) = send(&app, "GET", &published, None).await;
        assert_eq!(status, StatusCode::NOT_FOUND);

        let (_, first) = send(&app, "POST", &revisions, Some(json!({"data": {"v": 1}}))).await;
        let (_, second) = send(&app, "POST", &revisions, Some(json!({"data": {"v": 2}}))).await;
        let (status, _) = send(
            &app,
            "POST",
            &publications,
            Some(json!({"revisionId": second["id"]})),
        )
        .await;
        assert_eq!(status, StatusCode::CREATED);
        send(
            &app,
            "POST",
            &publications,
            Some(json!({"revisionId": first["id"]})),
        )
        .await;

        let (_, live) = send(&app, "GET", &published, None).await;
        assert_eq!(live["id"], first["id"]);
        assert_eq!(live["data"], json!({"v": 1}));

        let (_, list) = send(&app, "GET", &revisions, None).await;
        let flags: Vec<_> = list
            .as_array()
            .unwrap()
            .iter()
            .map(|r| r["published"].clone())
            .collect();
        assert_eq!(flags, vec![json!(false), json!(true)]);
    }

    #[tokio::test]
    async fn rejects_foreign_and_invalid_input() {
        let app = test_app().await;
        let (_, tum) = send(
            &app,
            "POST",
            "/sites/tum/documents/navigation/revisions",
            Some(json!({"data": {"v": 1}})),
        )
        .await;

        let (status, _) = send(&app, "GET", &format!("{DOC}/revisions/{}", tum["id"]), None).await;
        assert_eq!(status, StatusCode::NOT_FOUND);
        let (status, _) = send(
            &app,
            "POST",
            &format!("{DOC}/publications"),
            Some(json!({"revisionId": tum["id"]})),
        )
        .await;
        assert_eq!(status, StatusCode::NOT_FOUND);
        let (status, _) = send(
            &app,
            "POST",
            &format!("{DOC}/revisions"),
            Some(json!({"data": [1]})),
        )
        .await;
        assert_eq!(status, StatusCode::UNPROCESSABLE_ENTITY);
        let (status, _) = send(
            &app,
            "GET",
            "/sites/Bayern/documents/navigation/revisions",
            None,
        )
        .await;
        assert_eq!(status, StatusCode::BAD_REQUEST);
    }
}
