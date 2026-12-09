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
        const movie = {
          Title: data.Title,
          Year: data.Year,
          imdbID: data.imdbID,
        };
        watchlist.push(movie);
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
      });

    console.log("Adding movie:", imdbID);
  }
});

searchBtn.addEventListener("click", async function (e) {
  const searchRes = await fetch(
    `https://www.omdbapi.com/?apikey=203807bd&s=${searchInput.value.trim()}`,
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

    const movieHTML = movies
      .map(function (movie) {
        return `<div class="movie-card">
    <img src="${movie.Poster}" alt="${movie.Title}">
    <div>
      <div>
        <p>${movie.Title}</p>
        <p>⭐ ${movie.imdbRating}</p>
        <button class="watchlist-btn" data-imdbid="${movie.imdbID}">Add to Watchlist</button>
      </div>
      <div>
        <p>${movie.Runtime}</p>
        <p>${movie.Genre}</p>
      </div>
      <p>${movie.Plot}</p>
    </div>
  </div>`;
      })
      .join("");

    mainContent.innerHTML = movieHTML;
  } else {
    mainContent.innerHTML = "<p>No results found</p>";
  }
});
