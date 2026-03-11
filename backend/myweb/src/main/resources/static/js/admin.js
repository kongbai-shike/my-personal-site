const loginPanel = document.getElementById('login-panel');
const adminPanels = document.getElementById('admin-panels');
const adminUserEl = document.getElementById('admin-user');
const tableContainer = document.getElementById('table-container');
const btnLogin = document.getElementById('btn-login');
const btnLogout = document.getElementById('btn-logout');
const btnAdd = document.getElementById('btn-add');

let currentTab = 'projects';

function updateAdminState() {
  if (isLoggedIn()) {
    loginPanel.style.display = 'none';
    adminPanels.style.display = '';
    adminUserEl.textContent = '已登录';
  } else {
    loginPanel.style.display = '';
    adminPanels.style.display = 'none';
    adminUserEl.textContent = '未登录';
  }
}

async function login() {
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;
  try {
    const resp = await apiJson('/api/auth/login', 'POST', { username, password });
    setToken(resp.token);
    updateAdminState();
    loadCurrentTab();
  } catch (e) {
    alert('登录失败：' + e.message);
  }
}

function logout() {
  setToken(null);
  updateAdminState();
}

async function loadCurrentTab() {
  if (!isLoggedIn()) return;
  let url;
  if (currentTab === 'projects') url = '/api/code-projects';
  else if (currentTab === 'games') url = '/api/games';
  else if (currentTab === 'videos') url = '/api/videos';
  else if (currentTab === 'novels') url = '/api/novels';

  const items = await apiGet(url);
  renderTable(items);
}

function renderTable(items) {
  if (!items.length) {
    tableContainer.innerHTML = '<div class="card">暂无数据</div>';
    return;
  }
  const keys = Object.keys(items[0]);
  tableContainer.innerHTML = `
    <table class="table">
      <thead>
        <tr>${keys.map(k => `<th>${k}</th>`).join('')}<th>操作</th></tr>
      </thead>
      <tbody>
        ${items.map(row => `
          <tr>
            ${keys.map(k => `<td>${row[k] ?? ''}</td>`).join('')}
            <td>
              <button class="text-btn" data-id="${row.id}" data-op="edit">编辑</button>
              <button class="text-btn" data-id="${row.id}" data-op="delete">删除</button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

async function deleteItem(id) {
  if (!confirm('确认删除？')) return;
  let url;
  if (currentTab === 'projects') url = '/api/code-projects/' + id;
  else if (currentTab === 'games') url = '/api/games/' + id;
  else if (currentTab === 'videos') url = '/api/videos/' + id;
  else if (currentTab === 'novels') url = '/api/novels/' + id;
  await apiJson(url, 'DELETE');
  loadCurrentTab();
}

function bindEvents() {
  btnLogin.onclick = login;
  btnLogout.onclick = () => { logout(); loadCurrentTab(); };

  document.querySelectorAll('.sidebar-item[data-tab]').forEach(btn => {
    btn.onclick = () => {
      currentTab = btn.dataset.tab;
      loadCurrentTab();
    };
  });

  tableContainer.addEventListener('click', e => {
    const btn = e.target;
    if (btn.dataset && btn.dataset.op === 'delete') {
      deleteItem(btn.dataset.id);
    }
  });

  btnAdd.onclick = () => {
    alert('新增表单可按当前数据结构自行扩展。');
  };
}

document.addEventListener('DOMContentLoaded', () => {
  updateAdminState();
  bindEvents();
  if (isLoggedIn()) {
    loadCurrentTab();
  }
});

