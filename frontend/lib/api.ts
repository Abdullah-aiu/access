export const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export async function fetchUsers(token?: string) {
  const headers: Record<string, string> = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(`${apiUrl}/users`, { headers });
  return response.json();
}

export async function login(email: string, password: string) {
  const response = await fetch(`${apiUrl}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
}

export async function register(email: string, password: string, tenantId: string) {
  const response = await fetch(`${apiUrl}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, tenantId }),
  });
  return response.json();
}

export async function fetchTenants(token: string) {
  const response = await fetch(`${apiUrl}/tenants`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function fetchTenantStats(token: string) {
  const response = await fetch(`${apiUrl}/tenants/stats`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function fetchRooms(token: string) {
  const response = await fetch(`${apiUrl}/rooms`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}

export async function fetchBookings(token: string) {
  const response = await fetch(`${apiUrl}/bookings`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.json();
}
