const TOKEN_KEY = 'dg_token';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

function authHeaders() {
  const token = getToken();
  return token ? { 'Authorization': 'Bearer ' + token } : {};
}

function isLoggedIn() {
  return !!getToken();
}

function updateAdminLinkVisibility() {
  const adminLink = document.getElementById('admin-link');
  if (adminLink) {
    adminLink.style.display = isLoggedIn() ? 'inline-block' : 'none';
  }
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = isLoggedIn() ? '' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
  updateAdminLinkVisibility();
});

async function apiGet(url) {
  const resp = await fetch(url, { headers: authHeaders() });
  if (!resp.ok) throw new Error('请求失败: ' + resp.status);
  return resp.json();
}

async function apiJson(url, method, body) {
  const resp = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders()
    },
    body: JSON.stringify(body)
  });
  if (!resp.ok) throw new Error('请求失败: ' + resp.status);
  if (resp.status === 204) return null;
  return resp.json();
}

