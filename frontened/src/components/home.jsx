import { useEffect, useState } from "react";
import "./Home.css";

const API_KEY = "df37c84a4329ac3e0c350b75d130761b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

function Home() {
  const [movies, setMovies] = useState([]);

  // Fetch movies
  useEffect(() => {
    fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovies(data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">BingeWatch</h1>
        <button
          className="login-btn"
          onClick={() => (window.location.href = "/login")}
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h2>Unlimited movies, TV shows and more</h2>
        <p>Watch anywhere. Cancel anytime.</p>
      </header>

      {/* Movies Section */}
      <section className="movies">
        <h3>Popular Movies</h3>

        <div className="movie-row">
          {movies.map(movie => (
            <div
              key={movie.id}
              className="movie-card"
              onClick={() =>
                window.location.href = `/movie/${movie.id}`
              }
            >
              <img
                src={IMG_URL + movie.poster_path}
                alt={movie.title}
              />
              <div className="movie-info">
                <h4>{movie.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
