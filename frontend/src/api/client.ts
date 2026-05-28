import type {
  LoginResponse,
  TokenResponse,
  WeekMenu,
  BusRoute,
  CampusLocation,
} from '../types';

const API_BASE = '/api';

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem('token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options?.headers,
  };

  const res = await fetch(`${API_BASE}${url}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }));
    throw new Error(err.detail || 'Request failed');
  }
  return res.json();
}

export async function login(employeeId: string): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ employee_id: employeeId }),
  });
}

export async function verifyOtp(
  employeeId: string,
  otp: string
): Promise<TokenResponse> {
  return request<TokenResponse>('/auth/verify', {
    method: 'POST',
    body: JSON.stringify({ employee_id: employeeId, otp }),
  });
}

export async function getWeeklyMenu(): Promise<WeekMenu> {
  return request<WeekMenu>('/cafeteria/menu');
}

export async function getBusSchedules(): Promise<BusRoute[]> {
  return request<BusRoute[]>('/bus/schedule');
}

export async function getCampusLocations(): Promise<CampusLocation[]> {
  return request<CampusLocation[]>('/campus/locations');
}

export async function askAssistant(
  query: string
): Promise<{ response: string }> {
  return request<{ response: string }>('/assistant/query', {
    method: 'POST',
    body: JSON.stringify({ query }),
  });
}
