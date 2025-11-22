import PokemonCard from './PokemonCard'

function PokemonList({ pokemon }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px' }}>
      {pokemon.map((pokemons) => (
        <PokemonCard key={pokemons.name} name={pokemons.name} url={pokemons.url} />
      ))}
    </div>
  )
}

export default PokemonList
