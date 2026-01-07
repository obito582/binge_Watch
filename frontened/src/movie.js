const API_KEY = "df37c84a4329ac3e0c350b75d130761b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

const movieDetails = document.getElementById("movieDetails");

// Get movie ID from URL
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

async function fetchMovieDetails() {
  const response = await fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
  );
  const movie = await response.json();

  movieDetails.innerHTML = `
    <img src="${IMG_URL + movie.poster_path}" />
    <div class="movie-details-content">
      <h2>${movie.title}</h2>
      <div class="rating">⭐ ${movie.vote_average}</div>
      <p>${movie.overview}</p>
    </div>
  `;
}

fetchMovieDetails();
