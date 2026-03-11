const container = document.getElementById('novel-detail');

function getQueryParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

async function loadNovelDetail() {
  const id = getQueryParam('id');
  if (!id) {
    container.innerHTML = '<div>缺少小说 ID</div>';
    return;
  }
  try {
    const n = await apiGet('/api/novels/' + id);
    container.innerHTML = `
      <h1 style="margin-top:0;">${n.title}</h1>
      <div style="font-size:13px;color:#999;margin-bottom:8px;">${n.author || ''}</div>
      <p style="font-size:14px;line-height:1.7;">${n.description || ''}</p>
      ${n.downloadUrl ? `<p><a class="link-icon" href="${n.downloadUrl}" target="_blank">下载小说</a></p>` : ''}
      <p class="hint">章节在线阅读接口已预留（/api/novels/{id}/chapters/{chapterId}），可根据需要扩展。</p>
    `;
  } catch (e) {
    container.innerHTML = '<div>加载失败：' + e.message + '</div>';
  }
}

document.addEventListener('DOMContentLoaded', loadNovelDetail);

