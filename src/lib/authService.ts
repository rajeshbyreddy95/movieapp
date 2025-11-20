import { jwtDecode } from 'jwt-decode';
import { AuthToken, User } from '@/types';

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const SESSION_EXPIRY_KEY = 'session_expiry';

export class AuthService {
  static setTokens(token: AuthToken) {
    const expiryTime = Date.now() + SESSION_DURATION;
    
    localStorage.setItem(TOKEN_KEY, token.access_token);
    localStorage.setItem(REFRESH_TOKEN_KEY, token.refresh_token);
    localStorage.setItem(SESSION_EXPIRY_KEY, expiryTime.toString());
  }

  static getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  static getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  static isSessionValid(): boolean {
    if (typeof window === 'undefined') return false;
    
    const expiryTime = localStorage.getItem(SESSION_EXPIRY_KEY);
    if (!expiryTime) return false;
    
    return Date.now() < parseInt(expiryTime);
  }

  static getSessionRemainingTime(): number {
    if (typeof window === 'undefined') return 0;
    
    const expiryTime = localStorage.getItem(SESSION_EXPIRY_KEY);
    if (!expiryTime) return 0;
    
    const remaining = parseInt(expiryTime) - Date.now();
    return remaining > 0 ? remaining : 0;
  }

  static isTokenExpired(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      return decoded.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }

  static clearTokens() {
    if (typeof window === 'undefined') return;
    
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(SESSION_EXPIRY_KEY);
  }

  static async register(email: string, password: string, name: string) {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });

    if (!response.ok) throw new Error('Registration failed');
    
    const data = await response.json();
    this.setTokens(data.token);
    return data.user;
  }

  static async login(email: string, password: string) {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) throw new Error('Login failed');
    
    const data = await response.json();
    this.setTokens(data.token);
    return data.user;
  }

  static async refreshAccessToken() {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) throw new Error('No refresh token available');

    const response = await fetch('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) throw new Error('Token refresh failed');
    
    const data = await response.json();
    this.setTokens(data.token);
    return data.token;
  }

  static logout() {
    this.clearTokens();
  }

  static async getCurrentUser() {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) return null;
      
      return await response.json();
    } catch {
      return null;
    }
  }
}
