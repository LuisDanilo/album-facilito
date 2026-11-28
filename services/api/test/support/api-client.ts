import axios, { AxiosResponse, AxiosRequestConfig } from 'axios';

interface LoginResponse {
  accessToken: string;
}

export class APIClient {
  private token: string | null = null;
  private baseURL = process.env.API_BASE_URL || 'http://localhost:3000';

  async login(email: string, password: string) {
    const response: AxiosResponse<LoginResponse> = await axios.post(
      `${this.baseURL}/api/auth/login`,
      {
        email,
        password,
      }
    );
    this.token = response.data.accessToken;
  }

  async post(endpoint: string, data: Record<string, unknown>) {
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${this.token}` },
    };
    await axios.post(`${this.baseURL}${endpoint}`, data, config);
  }

  async get(endpoint: string) {
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${this.token}` },
    };
    await axios.get(`${this.baseURL}${endpoint}`, config);
  }

  async getStatus(): Promise<number> {
    const response: AxiosResponse = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return response.status;
  }

  async getBody(): Promise<Record<string, unknown>> {
    const response: AxiosResponse = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` },
    });
    return response.data as Record<string, unknown>;
  }

  async getToken(): Promise<string | null> {
    return this.token;
  }
}
