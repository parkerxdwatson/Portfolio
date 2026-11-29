// Page: all games with a genre filter.
function LibraryPage(state) {
  const shown = state.genre === "All" ? GAMES : GAMES.filter(g => g.genre === state.genre);
  return `
    ${PageHeader("Library", "Filter by genre and add games to your wishlist.")}
    ${FilterBar(state.genre)}
    ${CardGrid(shown, state.wishlist)}`;
}
