// App shell: maps routes to pages, renders, and handles events.
const PAGES = { home: HomePage, library: LibraryPage, wishlist: WishlistPage, suggest: SuggestPage };

function render(state) {
  document.getElementById("navbar").innerHTML = Navbar(state);
  document.getElementById("main").innerHTML = (PAGES[state.route] || HomePage)(state);
  document.getElementById("footer").innerHTML = Footer();
}

// One delegated click listener handles every link and button.
document.addEventListener("click", e => {
  const route = e.target.closest("[data-route]");
  if (route) { e.preventDefault(); location.hash = route.dataset.route; window.scrollTo(0, 0); return; }
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const { action, id, genre } = el.dataset;
  if (action === "toggle-save") Store.toggleWishlist(Number(id));
  if (action === "filter") Store.set({ genre });
  if (action === "reset-form") Store.set({ submitted: null });
});

document.addEventListener("submit", e => {
  if (e.target.id !== "suggestForm") return;
  e.preventDefault();
  const form = e.target;
  form.classList.add("was-validated");
  if (form.checkValidity()) Store.set({ submitted: form.querySelector("#who").value.trim() });
});

// Hash routing: back button and bookmarks work without a reload.
function syncRoute() {
  const route = location.hash.slice(1);
  Store.set({ route: PAGES[route] ? route : "home" });
}
window.addEventListener("hashchange", syncRoute);

Store.subscribe(render);
syncRoute();
