export const PokemonCard = ({ pokemonData }) => {
  return (
    <li className="pokemon-card">
      <div className="img-box">
        <img
          src={pokemonData.sprites.other.dream_world.front_default}
          alt="pokemon"
          className="pokemon-image"
        />
      </div>

      <h2 className="pokemon-name">{pokemonData.name}</h2>

      <div className="type-pill">
        <span>
          {pokemonData.types
            .map((curType) => {
              return curType.type.name;
            })
            .join(", ")}
        </span>
      </div>

      <div className="stats-grid">
        <div className="stat">
          <p>Height</p>
          <span>{pokemonData.height}</span>
        </div>
        <div className="stat">
          <p>Attack</p>
          <span>{pokemonData.stats[1].base_stat}</span>
        </div>
        <div className="stat">
          <p>Defense</p>
          <span>{pokemonData.stats[2].base_stat}</span>
        </div>
        <div className="stat">
          <p>Speed</p>
          <span>{pokemonData.stats[5].base_stat}</span>
        </div>
        <div className="stat">
          <p>Ability</p>
          {/* <span>
            {pokemonData.abilities
              .map((curAbility) => curAbility.ability.name)
              .join(", ")}
          </span> */}
          <span>{pokemonData.abilities[0].ability.name}</span>
        </div>
        <div className="stat">
          <p>Weight</p>
          <span>{pokemonData.weight}</span>
        </div>
      </div>
    </li>
  );
};
