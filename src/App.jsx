import React from "react";
import { useEffect } from "react";
import { useState } from "react";

import "./App.css";

const App = () => {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  let fetchPokemon = async () => {
    await fetch("https://pokeapi.co/api/v2/pokemon/ditto")
      .then((res) => res.json())
      .then((data) => {
        setApiData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  if (loading)
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );

  if (error) {
    return (
      <div>
        <h1>{error}</h1>
      </div>
    );
  }

  if (apiData) {
    return (
      <div className="container">
        <header>
          <h1>Lets Catch Pokemon</h1>
        </header>
        <ul className="card-demo">
          <li className="pokemon-card">
            <figure>
              <img
                src={apiData.sprites.other.dream_world.front_default}
                alt=""
              />
            </figure>
            <p className="name">{apiData.name}</p>
          </li>
        </ul>
      </div>
    );
  }
};

export default App;
