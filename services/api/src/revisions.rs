//! Append-only revision history per site and document, such as a site's navigation.

use axum::{
    Json, Router,
    extract::{Path, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::{get, post},
};
use serde::{Deserialize, Serialize};
use serde_json::value::RawValue;
use sqlx::SqlitePool;

const MAX_DOCUMENT_BYTES: usize = 512 * 1024;

pub fn routes() -> Router<SqlitePool> {
    Router::new()
        .route(
            "/sites/{site}/documents/{document}/revisions",
            get(list_revisions).post(create_revision),
        )
        .route(
            "/sites/{site}/documents/{document}/revisions/latest",
            get(latest_revision),
        )
        .route(
            "/sites/{site}/documents/{document}/revisions/{id}",
            get(get_revision),
        )
        .route(
            "/sites/{site}/documents/{document}/revisions/{id}/restore",
            post(restore_revision),
        )
        .route(
            "/sites/{site}/documents/{document}/publications",
            post(publish_revision),
        )
        .route(
            "/sites/{site}/documents/{document}/published",
            get(published_revision),
        )
}

#[derive(Debug)]
pub enum ApiError {
    InvalidPath,
    InvalidDocument(&'static str),
    NotFound,
    Database(sqlx::Error),
}

impl From<sqlx::Error> for ApiError {
    fn from(error: sqlx::Error) -> Self {
        Self::Database(error)
    }
}

#[derive(Serialize)]
struct ErrorBody {
    error: &'static str,
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, error) = match self {
            Self::InvalidPath => (StatusCode::BAD_REQUEST, "invalid site or document"),
            Self::InvalidDocument(reason) => (StatusCode::UNPROCESSABLE_ENTITY, reason),
            Self::NotFound => (StatusCode::NOT_FOUND, "not found"),
            Self::Database(error) => {
                eprintln!("database error: {error}");
                (StatusCode::INTERNAL_SERVER_ERROR, "internal error")
            }
        };
        (status, Json(ErrorBody { error })).into_response()
    }
}

type ApiResult<T> = Result<T, ApiError>;

#[derive(Deserialize)]
struct DocumentPath {
    site: String,
    document: String,
}

#[derive(Deserialize)]
struct RevisionPath {
    site: String,
    document: String,
    id: i64,
}

fn is_identifier(value: &str) -> bool {
    (1..=64).contains(&value.len())
        && value
            .bytes()
            .all(|byte| byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'-')
}

fn validate(site: &str, document: &str) -> ApiResult<()> {
    if is_identifier(site) && is_identifier(document) {
        Ok(())
    } else {
        Err(ApiError::InvalidPath)
    }
}

#[derive(Serialize, sqlx::FromRow)]
#[serde(rename_all = "camelCase")]
struct RevisionSummary {
    id: i64,
    created_at: String,
    restored_from: Option<i64>,
    published: bool,
}

#[derive(sqlx::FromRow)]
struct RevisionRow {
    id: i64,
    data: String,
    created_at: String,
    restored_from: Option<i64>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Revision {
    id: i64,
    created_at: String,
    restored_from: Option<i64>,
    data: Box<RawValue>,
}

impl TryFrom<RevisionRow> for Revision {
    type Error = ApiError;

    fn try_from(row: RevisionRow) -> ApiResult<Self> {
        let data = RawValue::from_string(row.data)
            .map_err(|error| ApiError::Database(sqlx::Error::Decode(Box::new(error))))?;
        Ok(Self {
            id: row.id,
            created_at: row.created_at,
            restored_from: row.restored_from,
            data,
        })
    }
}

#[derive(Deserialize)]
struct CreateRevision {
    data: Box<RawValue>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct CreatePublication {
    revision_id: i64,
}

#[derive(Serialize, sqlx::FromRow)]
#[serde(rename_all = "camelCase")]
struct Publication {
    revision_id: i64,
    published_at: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PublishedRevision {
    #[serde(flatten)]
    revision: Revision,
    published_at: String,
}

const REVISION_COLUMNS: &str = "id, data, created_at, restored_from";

async fn find_revision(
    pool: &SqlitePool,
    site: &str,
    document: &str,
    id: i64,
) -> ApiResult<RevisionRow> {
    sqlx::query_as(&format!(
        "SELECT {REVISION_COLUMNS} FROM revisions WHERE site_id = ? AND document = ? AND id = ?"
    ))
    .bind(site)
    .bind(document)
    .bind(id)
    .fetch_optional(pool)
    .await?
    .ok_or(ApiError::NotFound)
}

async fn find_latest(
    pool: &SqlitePool,
    site: &str,
    document: &str,
) -> ApiResult<Option<RevisionRow>> {
    Ok(sqlx::query_as(&format!(
        "SELECT {REVISION_COLUMNS} FROM revisions WHERE site_id = ? AND document = ? \
         ORDER BY id DESC LIMIT 1"
    ))
    .bind(site)
    .bind(document)
    .fetch_optional(pool)
    .await?)
}

async fn insert_revision(
    pool: &SqlitePool,
    site: &str,
    document: &str,
    data: &str,
    restored_from: Option<i64>,
) -> ApiResult<RevisionRow> {
    Ok(sqlx::query_as(&format!(
        "INSERT INTO revisions (site_id, document, data, restored_from) VALUES (?, ?, ?, ?) \
         RETURNING {REVISION_COLUMNS}"
    ))
    .bind(site)
    .bind(document)
    .bind(data)
    .bind(restored_from)
    .fetch_one(pool)
    .await?)
}

async fn list_revisions(
    State(pool): State<SqlitePool>,
    Path(DocumentPath { site, document }): Path<DocumentPath>,
) -> ApiResult<Json<Vec<RevisionSummary>>> {
    validate(&site, &document)?;
    let revisions = sqlx::query_as(
        "SELECT r.id, r.created_at, r.restored_from, \
           r.id = (SELECT p.revision_id FROM publications p JOIN revisions pr ON pr.id = p.revision_id \
                   WHERE pr.site_id = r.site_id AND pr.document = r.document \
                   ORDER BY p.id DESC LIMIT 1) IS 1 AS published \
         FROM revisions r WHERE r.site_id = ? AND r.document = ? ORDER BY r.id DESC",
    )
    .bind(&site)
    .bind(&document)
    .fetch_all(&pool)
    .await?;
    Ok(Json(revisions))
}

/// Stores a new revision unless it is identical to the latest one.
async fn create_revision(
    State(pool): State<SqlitePool>,
    Path(DocumentPath { site, document }): Path<DocumentPath>,
    Json(CreateRevision { data }): Json<CreateRevision>,
) -> ApiResult<(StatusCode, Json<Revision>)> {
    validate(&site, &document)?;
    let data = data.get();
    if data.len() > MAX_DOCUMENT_BYTES {
        return Err(ApiError::InvalidDocument("document too large"));
    }
    if !data.trim_start().starts_with('{') {
        return Err(ApiError::InvalidDocument("document must be a JSON object"));
    }
    if let Some(latest) = find_latest(&pool, &site, &document).await?
        && latest.data == data
    {
        return Ok((StatusCode::OK, Json(latest.try_into()?)));
    }
    let revision = insert_revision(&pool, &site, &document, data, None).await?;
    Ok((StatusCode::CREATED, Json(revision.try_into()?)))
}

async fn latest_revision(
    State(pool): State<SqlitePool>,
    Path(DocumentPath { site, document }): Path<DocumentPath>,
) -> ApiResult<Json<Revision>> {
    validate(&site, &document)?;
    let revision = find_latest(&pool, &site, &document)
        .await?
        .ok_or(ApiError::NotFound)?;
    Ok(Json(revision.try_into()?))
}

async fn get_revision(
    State(pool): State<SqlitePool>,
    Path(RevisionPath { site, document, id }): Path<RevisionPath>,
) -> ApiResult<Json<Revision>> {
    validate(&site, &document)?;
    let revision = find_revision(&pool, &site, &document, id).await?;
    Ok(Json(revision.try_into()?))
}

/// Rolls back by appending a copy of an earlier revision, so history is never rewritten.
async fn restore_revision(
    State(pool): State<SqlitePool>,
    Path(RevisionPath { site, document, id }): Path<RevisionPath>,
) -> ApiResult<(StatusCode, Json<Revision>)> {
    validate(&site, &document)?;
    let source = find_revision(&pool, &site, &document, id).await?;
    let revision = insert_revision(&pool, &site, &document, &source.data, Some(id)).await?;
    Ok((StatusCode::CREATED, Json(revision.try_into()?)))
}

async fn publish_revision(
    State(pool): State<SqlitePool>,
    Path(DocumentPath { site, document }): Path<DocumentPath>,
    Json(CreatePublication { revision_id }): Json<CreatePublication>,
) -> ApiResult<(StatusCode, Json<Publication>)> {
    validate(&site, &document)?;
    find_revision(&pool, &site, &document, revision_id).await?;
    let publication = sqlx::query_as(
        "INSERT INTO publications (revision_id) VALUES (?) RETURNING revision_id, published_at",
    )
    .bind(revision_id)
    .fetch_one(&pool)
    .await?;
    Ok((StatusCode::CREATED, Json(publication)))
}

async fn published_revision(
    State(pool): State<SqlitePool>,
    Path(DocumentPath { site, document }): Path<DocumentPath>,
) -> ApiResult<Json<PublishedRevision>> {
    validate(&site, &document)?;
    let publication: Publication = sqlx::query_as(
        "SELECT p.revision_id, p.published_at FROM publications p \
         JOIN revisions r ON r.id = p.revision_id \
         WHERE r.site_id = ? AND r.document = ? ORDER BY p.id DESC LIMIT 1",
    )
    .bind(&site)
    .bind(&document)
    .fetch_optional(&pool)
    .await?
    .ok_or(ApiError::NotFound)?;
    let revision = find_revision(&pool, &site, &document, publication.revision_id).await?;
    Ok(Json(PublishedRevision {
        revision: revision.try_into()?,
        published_at: publication.published_at,
    }))
}
