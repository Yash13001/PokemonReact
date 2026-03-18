import { useEffect, useState } from "react";
import "./Pokemon.css";
import { PokemonCard } from "./PokemonCard";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  const API = "https://pokeapi.co/api/v2/pokemon?limit=500&offset=0";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      //   console.log(data);

      const detailedPokemon = data.results.map(async (curElem) => {
        const res = await fetch(curElem.url);
        const data = await res.json();
        return data;
      });

      const pokemonData = await Promise.all(detailedPokemon);
      setPokemon(pokemonData);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
      setLoading(false);
      setError(true);
    }
  };

  const filteredData = pokemon.filter((curPoke) => {
    return curPoke.name.toLowerCase().includes(search.toLowerCase());
  });

  console.log(filteredData);

  useEffect(() => {
    fetchPokemon();
    console.log(pokemon);
  }, []);

  if (loading) {
    return (
      <>
        <div>
          <h1>Loading...</h1>
        </div>
      </>
    );
  }
  if (error) {
    return (
      <>
        <div>
          <h1>{error.message}</h1>
        </div>
      </>
    );
  }

  return (
    <div className="pokemon-container">
      <h1 className="main-heading">Pokédex Explorer</h1>

      <div className="search-section">
        <input
          type="text"
          placeholder="Search Pokémon..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* You will map API data here */}
      <ul className="card-grid">
        {filteredData.map((curPoke) => {
          return <PokemonCard key={curPoke.id} pokemonData={curPoke} />;
        })}
      </ul>
    </div>
  );
};

// yaash dhdavhsd
var ajsjdb = ysegd;
