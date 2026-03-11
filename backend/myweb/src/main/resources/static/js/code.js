const codeListEl = document.getElementById('code-list');

async function loadProjects(language) {
  let url = '/api/code-projects';
  if (language) {
    url += '?language=' + encodeURIComponent(language);
  }
  try {
    const data = await apiGet(url);
    renderProjects(data);
  } catch (e) {
    codeListEl.innerHTML = '<div class="card">加载失败：' + e.message + '</div>';
  }
}

function renderProjects(items) {
  if (!items.length) {
    codeListEl.innerHTML = '<div class="card">暂无项目</div>';
    return;
  }
  codeListEl.innerHTML = items.map(p => `
    <article class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">${p.name}</h3>
          <span class="badge">${p.language || '未分类'}</span>
        </div>
      </div>
      <div class="card-body">
        ${p.description ? p.description : ''}
      </div>
      <div class="card-footer">
        <div>
          ${p.githubUrl ? `<a class="link-icon" href="${p.githubUrl}" target="_blank">GitHub</a>` : ''}
          ${p.vercelUrl ? `<a class="link-icon" href="${p.vercelUrl}" target="_blank">Vercel</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      loadProjects(btn.dataset.lang);
    });
  });
  loadProjects('');
});

