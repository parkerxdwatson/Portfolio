// Component: navigation bar.
const ROUTES = [
  { id: "home", label: "Home" },
  { id: "library", label: "Library" },
  { id: "wishlist", label: "Wishlist" },
  { id: "suggest", label: "Suggest a game" }
];

function Navbar(state) {
  const links = ROUTES.map(r => `
    <li class="nav-item">
      <a class="nav-link ${state.route === r.id ? "active" : ""}" href="#${r.id}" data-route="${r.id}">
        ${r.label}${r.id === "wishlist" && state.wishlist.length ? ` (${state.wishlist.length})` : ""}
      </a>
    </li>`).join("");
  return `
    <nav class="navbar navbar-expand-md bg-body-tertiary">
      <div class="container">
        <a class="navbar-brand" href="#home" data-route="home">Game Library</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navLinks" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navLinks">
          <ul class="navbar-nav ms-auto">${links}</ul>
        </div>
      </div>
    </nav>`;
}
