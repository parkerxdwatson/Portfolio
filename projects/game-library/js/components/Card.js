// Component: one game card. Used on the Home, Library, and Wishlist pages.
function Card(game, isSaved) {
  return `
    <div class="col-12 col-sm-6 col-lg-4">
      <div class="card game-card">
        <div class="card-body d-flex flex-column">
          <div class="icon">${game.icon}</div>
          <h5 class="card-title">${game.title}</h5>
          <h6 class="card-subtitle mb-2 text-secondary">${game.genre} · ${game.year}</h6>
          <p class="card-text">${game.note}</p>
          <p class="small text-secondary">${game.platform}</p>
          <button class="btn btn-sm btn-outline-light mt-auto ${isSaved ? "saved" : ""}" data-action="toggle-save" data-id="${game.id}">
            ${isSaved ? "Remove from wishlist" : "Add to wishlist"}
          </button>
        </div>
      </div>
    </div>`;
}

// Component: grid of cards.
function CardGrid(games, wishlist) {
  return `<div class="row g-3">${games.map(g => Card(g, wishlist.includes(g.id))).join("")}</div>`;
}
