function PokemonDetails({ pokemon, onBack }) {
  if (!pokemon) return null;

  return (
    <div className="details">
      <button onClick={onBack}>
        Voltar
      </button>

      <h1>
        #{pokemon?.id}{" "}
        {pokemon?.name ? pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) : ""}
      </h1>

      <img 
        src={pokemon?.sprites?.other?.["official-artwork"]?.front_default} 
        alt={pokemon?.name} 
      />

      <h2>Tipos</h2>
      <ul>
        {pokemon?.types?.map((type) => (
          <li key={type.type.name}>
            {type.type.name}
          </li>
        ))}
      </ul>

      <h2>Status</h2>
      <ul>
        {pokemon?.stats?.map((stat) => (
          <li key={stat.stat.name}>
            {stat.stat.name}: {stat.base_stat}
          </li>
        ))}
      </ul>

      <p>Altura: {pokemon?.height}</p>
      <p>Peso: {pokemon?.weight}</p>
    </div>
  );
}

export default PokemonDetails;