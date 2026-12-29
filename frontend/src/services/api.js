const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function fetchProviders() {
  const response = await fetch(`${API_URL}/api/providers`);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}
