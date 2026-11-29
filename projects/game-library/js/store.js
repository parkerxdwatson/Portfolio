// Simple state container. Changing state re-renders the app.
const Store = {
  state: {
    route: "home",   // current page
    genre: "All",    // filter on the Library page
    wishlist: [],    // ids of saved games
    submitted: null  // name from the suggestion form
  },
  listeners: [],
  set(partial) { Object.assign(this.state, partial); this.listeners.forEach(fn => fn(this.state)); },
  subscribe(fn) { this.listeners.push(fn); },
  toggleWishlist(id) {
    const wishlist = this.state.wishlist.includes(id)
      ? this.state.wishlist.filter(x => x !== id)
      : [...this.state.wishlist, id];
    this.set({ wishlist });
  }
};
