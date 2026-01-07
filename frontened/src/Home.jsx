import React, { useEffect, useState } from "react";

const API_KEY = "df37c84a4329ac3e0c350b75d130761b";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  return (
    <>
      <nav className="navbar">
        <h1 className="logo">BingeWatch</h1>
        <button onClick={() => window.location.href = "../login.html"}>
          Logout
        </button>
      </nav>

      <header className="hero">
        <h2>Unlimited movies, TV shows and more</h2>
        <p>Watch anywhere. Cancel anytime.</p>
      </header>

      <section className="movies">
        {movies.map(movie => (
          <div className="movie-card" key={movie.id}>
            <img src={IMG_URL + movie.poster_path} />
            <h4>{movie.title}</h4>
          </div>
        ))}
      </section>
    </>
  );
}

export default Home;
