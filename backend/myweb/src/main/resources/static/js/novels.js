const novelListEl = document.getElementById('novel-list');

async function loadNovels() {
  try {
    const items = await apiGet('/api/novels');
    if (!items.length) {
      novelListEl.innerHTML = '<div class="card">暂无小说</div>';
      return;
    }
    novelListEl.innerHTML = items.map(n => `
      <article class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${n.title}</h3>
            <div style="font-size:12px;color:#999;">${n.author || ''}</div>
          </div>
        </div>
        <div class="card-body">
          ${n.description ? n.description.substring(0, 120) + '…' : ''}
        </div>
        <div class="card-footer">
          <a class="link-icon" href="/novel-detail.html?id=${n.id}">阅读详情</a>
          ${n.downloadUrl ? `<a class="link-icon" href="${n.downloadUrl}" target="_blank">下载</a>` : ''}
        </div>
      </article>
    `).join('');
  } catch (e) {
    novelListEl.innerHTML = '<div class="card">加载失败：' + e.message + '</div>';
  }
}

document.addEventListener('DOMContentLoaded', loadNovels);

