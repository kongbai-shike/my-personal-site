const gameListEl = document.getElementById('game-list');

async function loadGames() {
  try {
    const items = await apiGet('/api/games');
    if (!items.length) {
      gameListEl.innerHTML = '<div class="card">暂无游戏</div>';
      return;
    }
    gameListEl.innerHTML = items.map(g => `
      <article class="card" onclick="window.open('${g.gameUrl}', '_blank')">
        <div class="card-header">
          <div>
            <h3 class="card-title">${g.name}</h3>
          </div>
        </div>
        <div class="card-body">
          ${g.description || ''}
        </div>
      </article>
    `).join('');
  } catch (e) {
    gameListEl.innerHTML = '<div class="card">加载失败：' + e.message + '</div>';
  }
}

document.addEventListener('DOMContentLoaded', loadGames);

