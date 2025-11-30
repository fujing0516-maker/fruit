export interface ApiClientOptions {
  baseUrl?: string;
  token?: string | null;
}

export class ApiClient {
  private baseUrl: string;
  private token: string | null;

  constructor(options: ApiClientOptions = {}) {
    this.baseUrl = options.baseUrl ?? (import.meta.env.VITE_API_BASE_URL as string) ?? '/api';
    this.token = options.token ?? null;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers = new Headers(init.headers);
    headers.set('Content-Type', 'application/json');
    if (this.token) headers.set('Authorization', `Bearer ${this.token}`);

    const res = await fetch(this.baseUrl + path, { ...init, headers });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(text || `Request failed ${res.status}`);
    }
    return (await res.json()) as T;
  }
}

export const apiClient = new ApiClient();


