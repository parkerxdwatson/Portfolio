// Page: welcome section with three featured games.
function HomePage(state) {
  return `
    <div class="p-4 mb-4 rounded bg-body-tertiary">
      <h1>Game Library</h1>
      <p class="lead">Browse a small collection of games, filter by genre, and build your own wishlist.</p>
      <a class="btn btn-primary" href="#library" data-route="library">Browse library</a>
    </div>
    <h3 class="mb-3">Featured</h3>
    ${CardGrid(GAMES.filter(g => [1, 3, 6].includes(g.id)), state.wishlist)}`;
}
