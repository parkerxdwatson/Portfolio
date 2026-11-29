// Component: genre filter buttons.
function FilterBar(active) {
  return `<div class="mb-4">${GENRES.map(g =>
    `<button class="btn btn-outline-secondary me-2 mb-2 ${g === active ? "active-filter" : ""}" data-action="filter" data-genre="${g}">${g}</button>`
  ).join("")}</div>`;
}
