function PokemonCard({ pokemon, onSelect }) {
  return (
    <div
      className="pokemon-card"
      onClick={() => onSelect(pokemon)}
    >
      <img
        src={pokemon?.sprites?.front_default}
        alt={pokemon?.name}
      />
      <h3>
        #{pokemon?.id} {pokemon?.name}
      </h3>
    </div>
  );
}

export default PokemonCard;