import { useEffect, useState } from 'react'
import './App.css'
import PokemonList from './components/PokemonList'

function App() {
  const [pokemon, setPokemon] = useState([])
  const [pages, setPages] = useState(0)
  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/?limit=20&offset=${pages * 20}`)
      .then((response) => response.json())
      .then((data) => setPokemon(data.results))
  }, [pages])

  return (
    <>
      <h1 style={{ textAlign: 'center' }}>Pokemons</h1>
      <PokemonList pokemon={pokemon} />
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px' }}>
        <button onClick={() => setPages(pages - 1)}>Prev</button>
        <button onClick={() => setPages(pages + 1)}>Next</button>
      </div>
    </>
  )
}

export default App
