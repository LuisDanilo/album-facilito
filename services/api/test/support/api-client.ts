import axios, { AxiosResponse } from 'axios';

export class APIClient {
  private token: string | null = null;
  private baseURL = process.env.API_BASE_URL || 'http://localhost:3000';

  async login(email: string, password: string) {
    const response: AxiosResponse = await axios.post(`${this.baseURL}/api/auth/login`, { email, password });
    this.token = response.data.accessToken;
  }

  async post(endpoint: string, data: any) {
    await axios.post(`${this.baseURL}${endpoint}`, data, {
      headers: { Authorization: `Bearer ${this.token}` }
    });
  }

  async get(endpoint: string) {
    await axios.get(`${this.baseURL}${endpoint}`, {
      headers: { Authorization: `Bearer ${this.token}` }
    });
  }

  async getStatus(): Promise<number> {
    const response: AxiosResponse = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` }
    });
    return response.status;
  }

  async getBody(): Promise<any> {
    const response: AxiosResponse = await axios.get(`${this.baseURL}/`, {
      headers: { Authorization: `Bearer ${this.token}` }
    });
    return response.data;
  }

  async getToken(): Promise<string | null> {
    return this.token;
  }
}