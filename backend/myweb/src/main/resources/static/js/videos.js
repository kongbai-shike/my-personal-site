const videoListEl = document.getElementById('video-list');

async function loadVideos() {
  try {
    const items = await apiGet('/api/videos');
    if (!items.length) {
      videoListEl.innerHTML = '<div class="card">暂无视频</div>';
      return;
    }
    videoListEl.innerHTML = items.map(v => `
      <article class="card" onclick="window.open('${v.bilibiliUrl}', '_blank')">
        <div class="card-header">
          <div>
            <h3 class="card-title">${v.title}</h3>
            <div style="font-size:12px;color:#999;">${v.author || ''}</div>
          </div>
          <span class="badge">${v.duration || ''}</span>
        </div>
      </article>
    `).join('');
  } catch (e) {
    videoListEl.innerHTML = '<div class="card">加载失败：' + e.message + '</div>';
  }
}

function initAdminVideo() {
  const toolbar = document.getElementById('video-toolbar');
  if (!toolbar || !isLoggedIn()) return;
  toolbar.style.display = '';

  const dialog = document.getElementById('video-dialog');
  const btnAdd = document.getElementById('btn-add-video');
  const btnCancel = document.getElementById('btn-cancel-video');
  const btnFetch = document.getElementById('btn-fetch-video');
  const btnSave = document.getElementById('btn-save-video');
  const urlInput = document.getElementById('bili-url');
  const preview = document.getElementById('video-preview');
  const saveActions = document.getElementById('video-save-actions');

  let fetchedInfo = null;

  btnAdd.onclick = () => {
    dialog.style.display = 'flex';
    urlInput.value = '';
    preview.style.display = 'none';
    saveActions.style.display = 'none';
    fetchedInfo = null;
  };

  btnCancel.onclick = () => {
    dialog.style.display = 'none';
  };

  btnFetch.onclick = async () => {
    try {
      const resp = await apiJson('/api/videos/fetch-from-bilibili', 'POST', { url: urlInput.value });
      fetchedInfo = resp;
      preview.innerHTML = `
        <div><strong>${resp.title}</strong></div>
        <div>${resp.author || ''}</div>
        <div>${resp.duration || ''}</div>
      `;
      preview.style.display = '';
      saveActions.style.display = '';
    } catch (e) {
      preview.innerHTML = '解析失败：' + e.message;
      preview.style.display = '';
    }
  };

  btnSave.onclick = async () => {
    if (!fetchedInfo) return;
    await apiJson('/api/videos', 'POST', fetchedInfo);
    dialog.style.display = 'none';
    loadVideos();
  };
}

document.addEventListener('DOMContentLoaded', () => {
  loadVideos();
  initAdminVideo();
});

