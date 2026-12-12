import type { NavigationData } from "@rcds/components";
import type { SiteSnapshot } from "@rcds/contracts";
import { findMissingPageLink } from "../../../sites/snapshot";

/**
 * Returns the site's published navigation from the API when `RCDS_API_URL` is set,
 * otherwise the fixture navigation, so the build works without the backend.
 */
export async function loadPublishedNavigation(
  snapshot: SiteSnapshot<unknown, NavigationData>,
): Promise<NavigationData> {
  const apiUrl: string | undefined = import.meta.env.RCDS_API_URL;
  if (!apiUrl) {
    return snapshot.navigation;
  }

  const url = new URL(
    `sites/${encodeURIComponent(snapshot.site.id)}/documents/navigation/published`,
    apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`,
  );
  const response = await fetch(url);
  if (response.status === 404) {
    console.warn(
      `No published navigation for "${snapshot.site.id}"; using the fixture navigation.`,
    );
    return snapshot.navigation;
  }
  if (!response.ok) {
    throw new Error(
      `Loading the published navigation failed with status ${response.status}.`,
    );
  }
  const { data } = (await response.json()) as { data: NavigationData };
  if (findMissingPageLink(data, snapshot.pages)) {
    console.warn(
      `Published navigation for "${snapshot.site.id}" links to unavailable pages. Using configured navigation.`,
    );
    return snapshot.navigation;
  }
  return data;
}
