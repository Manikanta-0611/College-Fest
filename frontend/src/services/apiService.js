const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function post(path, body) {
  const response = await fetch(API_BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (path === '/ticket/lookup' && response.status === 404) return null;
  if (!response.ok) throw new Error(data.error || 'Request failed.');
  return data.ticket;
}

export const registerParticipantAPI = (formData) => post('/register', formData);
export const lookupTicketAPI = (email, query) => post('/ticket/lookup', { email, query });

export async function loadParticipants(password) {
  const response = await fetch(API_BASE + '/registrations', {
    headers: { Authorization: 'Bearer ' + password }, cache: 'no-store'
  });
  if (!response.ok) throw new Error(response.status === 401
    ? 'Check your admin password.' : 'Participant list unavailable. Check server configuration.');
  return (await response.json()).participants;
}
