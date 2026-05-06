import type { ApiResponse } from "@/lib/types";

const API_BASE = "/api/v1";

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "content-type": "application/json",
      ...init?.headers,
    },
    ...init,
  });
  const payload = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !payload.ok || !payload.data) {
    throw new Error(payload.error?.message ?? "Request failed");
  }

  return payload.data;
}

export const api = {
  createProject: <T>(body: unknown) =>
    apiRequest<T>("/projects", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  extractConcepts: <T>(projectId: string) =>
    apiRequest<T>(`/projects/${projectId}/extract-concepts`, { method: "POST" }),
  saveConcepts: <T>(projectId: string, concepts: unknown[]) =>
    apiRequest<T>(`/projects/${projectId}/concepts`, {
      method: "PUT",
      body: JSON.stringify({ concepts }),
    }),
  detectVoids: <T>(projectId: string) =>
    apiRequest<T>(`/projects/${projectId}/detect-voids`, { method: "POST" }),
  generateReport: <T>(projectId: string) =>
    apiRequest<T>(`/projects/${projectId}/generate-report`, { method: "POST" }),
  trackEvent: <T>(eventName: string, eventProps: Record<string, unknown> = {}) =>
    apiRequest<T>("/events", {
      method: "POST",
      body: JSON.stringify({ event_name: eventName, event_props: eventProps }),
    }),
};

