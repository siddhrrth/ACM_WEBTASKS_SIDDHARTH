import { Resource, ResourceComment, ResourcePayload, User } from '../types';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://localhost:5000/api';

export class ApiError extends Error {
  status: number;
  details?: string[];

  constructor(status: number, message: string, details?: string[]) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(0, 'Unable to reach the server. Please check your connection or API URL.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.error || `Request failed with status ${response.status}`,
      data.details
    );
  }

  return data as T;
}

export const api = {
  register(payload: { name: string; email: string; password: string; department: string }) {
    return request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload: { email: string; password: string }) {
    return request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getMe(token: string) {
    return request<{ user: User }>('/auth/me', {}, token);
  },

  getResources(filters: { q?: string; category?: string; semester?: string; sort?: string } = {}) {
    const params = new URLSearchParams();
    if (filters.q) params.set('q', filters.q);
    if (filters.category && filters.category !== 'All') params.set('category', filters.category);
    if (filters.semester && filters.semester !== 'All') params.set('semester', filters.semester);
    if (filters.sort) params.set('sort', filters.sort);
    const qs = params.toString();
    return request<{ resources: Resource[] }>(`/resources${qs ? `?${qs}` : ''}`);
  },

  getResourceById(id: number) {
    return request<{ resource: Resource; comments: ResourceComment[] }>(`/resources/${id}`);
  },

  createResource(payload: ResourcePayload, token: string) {
    return request<{ resource: Resource }>(
      '/resources',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      token
    );
  },

  updateResource(id: number, payload: ResourcePayload, token: string) {
    return request<{ resource: Resource }>(
      `/resources/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(payload),
      },
      token
    );
  },

  deleteResource(id: number, token: string) {
    return request<{ message: string; id: number }>(
      `/resources/${id}`,
      {
        method: 'DELETE',
      },
      token
    );
  },

  addComment(resourceId: number, body: string, token: string) {
    return request<{ comment: ResourceComment }>(
      `/resources/${resourceId}/comments`,
      {
        method: 'POST',
        body: JSON.stringify({ body }),
      },
      token
    );
  },

  deleteComment(resourceId: number, commentId: number, token: string) {
    return request<{ message: string; id: number }>(
      `/resources/${resourceId}/comments/${commentId}`,
      {
        method: 'DELETE',
      },
      token
    );
  },
};
