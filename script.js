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

searchBtn.addEventListener("click", function (e) {
  fetch(
    `https://www.omdbapi.com/?apikey=203807bd&s=${searchInput.value.trim()}`,
  )
    .then((res) => res.json())
    .then((data) => {
      if (data.Search) {
        fetch(
          `https://www.omdbapi.com/?apikey=203807bd&i=${data.Search[0].imdbID}`,
        )
          .then((res) => res.json())
          .then((data) => {
            mainContent.innerHTML = `<div class="movie-card">
                <img src="${data.Poster}" alt="${data.Title}">
                <div>
                    <div>
                        <p>${data.Title}</p>
                        <p>⭐ ${data.imdbRating}</p>
                        <button class="watchlist-btn" data-imdbid="${data.imdbID}">Add to Watchlist</button>
                    </div>
                    <div>
                        <p>${data.Runtime}</p>
                        <p>${data.Genre}</p>
                    </div>
                    <p>${data.Plot}</p>
                </div>
            </div>`;
          });
      } else {
        mainContent.innerHTML = "<p>No results found</p>";
      }
    });
});
