const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const mainContent = document.getElementById("main-content");

mainContent.addEventListener("click", function (e) {
  if (e.target.classList.contains("watchlist-btn")) {
    const imdbID = e.target.dataset.imdbid;
    fetch(`https://www.omdbapi.com/?apikey=203807bd&i=${imdbID}`)
      .then((res) => res.json())
      .then((data) => {
        let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

        // 檢查係咪已經存在
        const alreadyAdded = watchlist.some(function (movie) {
          return movie.imdbID === imdbID;
        });

        if (!alreadyAdded) {
          watchlist.push(data); // 儲存完整資料
          localStorage.setItem("watchlist", JSON.stringify(watchlist));
          e.target.textContent = "✓ Added";
          e.target.disabled = true;
        }
      });
  }
});

function renderMovies(moviesToRender) {
  // read watchlist
  const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

  const movieHTML = moviesToRender
    .map(function (movie) {
      const alreadyAdded = watchlist.some(function (savedMovie) {
        return savedMovie.imdbID === movie.imdbID;
      });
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
        <button
  class="watchlist-btn"
  data-imdbid="${movie.imdbID}"
  ${alreadyAdded ? "disabled" : ""}
>
  ${alreadyAdded ? "✓ Added" : "➕ Watchlist"}
</button>
      </div>
      <p>${movie.Plot}</p>
    </div>
  </div>`;
    })
    .join("");
  mainContent.classList.remove("empty");
  mainContent.innerHTML = movieHTML;
}

function renderNoResults() {
  mainContent.innerHTML = `<p class="no-result">Unable to find what you're looking for. Please try another search.</p>`;
  mainContent.classList.add("empty");
}

searchBtn.addEventListener("click", async function (e) {
  const query = searchInput.value.trim();
  const searchRes = await fetch(
    `https://www.omdbapi.com/?apikey=203807bd&s=${query}`,
  );
  const searchData = await searchRes.json();

  if (searchData.Search) {
    const promises = searchData.Search.map(function (movie) {
      return fetch(
        `https://www.omdbapi.com/?apikey=203807bd&i=${movie.imdbID}`,
      );
    });

    const responses = await Promise.all(promises);
    const moviePromises = responses.map(function (res) {
      return res.json();
    });
    // movies 儲存咗每部電影嘅詳細資訊
    const movies = await Promise.all(moviePromises);
    console.log(movies);
    sessionStorage.setItem(
      "movieSearchState",
      JSON.stringify({
        query: query,
        movies: movies,
      }),
    );
    renderMovies(movies);
  } else {
    sessionStorage.setItem(
      "movieSearchState",
      JSON.stringify({
        query: query,
        movies: [],
      }),
    );
    renderNoResults();
  }
});

const savedSearch = JSON.parse(sessionStorage.getItem("movieSearchState"));

if (savedSearch) {
  searchInput.value = savedSearch.query;

  if (savedSearch.movies.length > 0) {
    renderMovies(savedSearch.movies);
  } else {
    renderNoResults();
  }
}
