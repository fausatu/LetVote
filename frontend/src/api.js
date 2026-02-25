// Utilitaire pour se connecter au backend Node.js
export const API_URL = 'http://localhost:3001';

export async function getStatus() {
  const response = await fetch(`${API_URL}/api/status`);
  return response.json();
}
