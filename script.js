const API_KEY = "167d7f6de6762d4de34a370c5e63e3b5";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

// Streaming links (simplified - TMDB has a watch providers endpoint)
const streamingLinks = {
  netflix: "https://www.netflix.com/search?q=",
  prime: "https://www.amazon.com/s?k=",
  apple: "https://tv.apple.com/search?term="
};

async function fetchTrending() {
  const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
  const data = await res.json();
  displayMovies(data.results);
}

async function searchMovies() {
  const query = document.getElementById("searchInput").value;
  if (!query) return;
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
  const data = await res.json();
  displayMovies(data.results);
}

function displayMovies(movies) {
  const grid = document.getElementById("movieGrid");
  grid.innerHTML = "";
  movies.forEach(movie => {
    if (!movie.poster_path) return;
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${IMG_URL}${movie.poster_path}" alt="${movie.title}" />
      <div class="info">
        <h3>${movie.title}</h3>
        <p>⭐ ${movie.vote_average.toFixed(1)}</p>
      </div>
    `;
    card.onclick = () => openModal(movie);
    grid.appendChild(card);
  });
}

function openModal(movie) {
  const title = encodeURIComponent(movie.title);
  document.getElementById("modalBody").innerHTML = `
    <img src="${IMG_URL}${movie.backdrop_path || movie.poster_path}" alt="${movie.title}" />
    <h2>${movie.title}</h2>
    <p class="rating">⭐ ${movie.vote_average.toFixed(1)} / 10 &nbsp;|&nbsp; ${movie.release_date?.split("-")[0]}</p>
    <p class="overview">${movie.overview}</p>
    <p style="margin-bottom:10px; color:#aaa;">Where to watch:</p>
    <div class="streaming">
      <a href="${streamingLinks.netflix}${title}" target="_blank">Netflix</a>
      <a href="${streamingLinks.prime}${title}" target="_blank" class="prime">Prime Video</a>
      <a href="${streamingLinks.apple}${title}" target="_blank" class="apple">Apple TV</a>
    </div>
  `;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// Load trending on start
fetchTrending();