// Page: suggestion form with validation. Submitting swaps in a confirmation message.
function SuggestPage(state) {
  if (state.submitted) {
    return `${PageHeader("Thanks!", `Thanks, ${state.submitted}. Your suggestion was received.`)}
      <button class="btn btn-primary" data-action="reset-form">Suggest another</button>`;
  }
  return `
    ${PageHeader("Suggest a game", "Know a game that should be in the library? Tell us.")}
    <form id="suggestForm" class="row g-3" style="max-width:600px" novalidate>
      <div class="col-12">
        <label class="form-label" for="who">Your name</label>
        <input class="form-control" id="who" required minlength="2">
        <div class="invalid-feedback">Enter your name (at least 2 characters).</div>
      </div>
      <div class="col-12">
        <label class="form-label" for="title">Game title</label>
        <input class="form-control" id="title" required>
        <div class="invalid-feedback">Enter a game title.</div>
      </div>
      <div class="col-12">
        <label class="form-label" for="genre">Genre</label>
        <select class="form-select" id="genre" required>
          <option value="">Choose a genre</option>
          ${GENRES.filter(g => g !== "All").map(g => `<option>${g}</option>`).join("")}
        </select>
        <div class="invalid-feedback">Choose a genre.</div>
      </div>
      <div class="col-12"><button class="btn btn-primary" type="submit">Submit</button></div>
    </form>`;
}
