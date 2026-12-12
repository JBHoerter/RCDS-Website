export interface RevisionSummary {
  id: number;
  createdAt: string;
  restoredFrom: number | null;
  published: boolean;
}

export interface Revision<Data> {
  id: number;
  createdAt: string;
  restoredFrom: number | null;
  data: Data;
}

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`API request failed with status ${status}`);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: init?.body ? { "Content-Type": "application/json" } : undefined,
  });
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  return (await response.json()) as T;
}

/** Revision history of one document of one site, for example its navigation. */
export function documentApi<Data>(siteId: string, document: string) {
  const prefix = `/sites/${encodeURIComponent(siteId)}/documents/${encodeURIComponent(document)}`;

  return {
    list: () => request<RevisionSummary[]>(`${prefix}/revisions`),
    latest: async () => {
      try {
        return await request<Revision<Data>>(`${prefix}/revisions/latest`);
      } catch (error) {
        if (error instanceof ApiError && error.status === 404) {
          return undefined;
        }
        throw error;
      }
    },
    save: (data: Data) =>
      request<Revision<Data>>(`${prefix}/revisions`, {
        method: "POST",
        body: JSON.stringify({ data }),
      }),
    restore: (id: number) =>
      request<Revision<Data>>(`${prefix}/revisions/${id}/restore`, {
        method: "POST",
      }),
    publish: (revisionId: number) =>
      request<unknown>(`${prefix}/publications`, {
        method: "POST",
        body: JSON.stringify({ revisionId }),
      }),
  };
}
