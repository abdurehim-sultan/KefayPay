const API_URL = import.meta.env.VITE_API_URL || '/api';

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(
    `${API_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`,
    options
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}