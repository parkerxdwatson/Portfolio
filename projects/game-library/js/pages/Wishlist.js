// Page: saved games, or a message if none are saved.
function WishlistPage(state) {
  const mine = GAMES.filter(g => state.wishlist.includes(g.id));
  const body = mine.length
    ? CardGrid(mine, state.wishlist)
    : `<p>Your wishlist is empty. <a href="#library" data-route="library">Browse the library</a> to add games.</p>`;
  return `${PageHeader("Wishlist", `${mine.length} game(s) saved.`)}${body}`;
}
