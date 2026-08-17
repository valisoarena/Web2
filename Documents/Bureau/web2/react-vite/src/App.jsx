import { useState, useEffect } from "react";

async function fetchPokemons() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data = await res.json();

  const details = await Promise.all(
    data.results.map((p) => fetch(p.url).then((r) => r.json()))
  );

  details.sort((a, b) => a.name.localeCompare(b.name));

  return details;
}

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchPokemons();
      setPokemons(data);
    };
    loadData();
  }, []);

  const pokemonCards = [];
  for (let i = 0; i < pokemons.length; i++) {
    const pokemon = pokemons[i];
    const id = pokemon.id;
    const paddedId = `#${String(id).padStart(3, "0")}`;
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    pokemonCards.push(
      <div key={id} className="card">
        <span className="card-id">{paddedId}</span>
        <img src={imgUrl} alt={pokemon.name} className="card-img" />
        <h3 className="card-name">{pokemon.name}</h3>
      </div>
    );
  }

  return (
    <div className="pokedex-container">
      <h1>Pokédex</h1>
      <p>The first 100 pokemons, straight from PokéAPI.</p>

      <div className="pokedex-grid">
        {pokemonCards}
      </div>
    </div>
  );
}

export default App;