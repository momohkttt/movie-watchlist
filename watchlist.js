const watchlistContent = document.getElementById("watchlist-content");

function renderWatchlist() {
  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  if (watchlist.length === 0) {
    watchlistContent.classList.add("empty");
    watchlistContent.innerHTML = `<p class="start-title">Your watchlist is looking a little empty...</p><br>
  <a class="watchlist-add-movie" href="index.html">➕ Let's add some movies</a>`;
  } else {
    watchlistContent.classList.remove("empty");
    const movieHTML = watchlist
      .map(function (movie) {
        return `<div class="movie-card">
      <img src="${movie.Poster}" alt="${movie.Title}">
      <div class="movie-info">
        <div>
          <h2 class="movie-title">${movie.Title}</h2>
          <p>⭐ ${movie.imdbRating}</p>
        </div>
        <div class="movie-detail">
          <p>${movie.Runtime}</p>
          <p>${movie.Genre}</p>
          <button class="remove-btn" data-imdbid="${movie.imdbID}">➖ Remove</button>
        </div>
        <p>${movie.Plot}</p>
      </div>
    </div>`;
      })
      .join("");

    watchlistContent.innerHTML = movieHTML;
  }
}

watchlistContent.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-btn")) {
    const imdbID = e.target.dataset.imdbid;
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    watchlist = watchlist.filter(function (movie) {
      return movie.imdbID !== imdbID;
    });
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    renderWatchlist();
  }
});

renderWatchlist();
