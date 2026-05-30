// src/api.js
// All API calls go through here — base URL points to PHP backend

const BASE = 'http://localhost/activity5/backend/api';

export async function apiRegister(data) {
  const res = await fetch(`${BASE}/register.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function apiLogin(data) {
  const res = await fetch(`${BASE}/login.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function apiGetUsers() {
  const res = await fetch(`${BASE}/users.php`);
  return res.json();
}

export async function apiUpdateUser(data) {
  const res = await fetch(`${BASE}/update.php`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}
