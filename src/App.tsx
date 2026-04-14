import {  useEffect, useState } from 'react'
import type { PokemonListItem} from './types/pokemon'

import PokemonList from './components/PokemonList'

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=20"
function App() {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect (()=>{
    getPokemons()
  },[])

  const getPokemons = async ()=>{
    try {
      setLoading(true)
      const response = await fetch(API_URL)
      const data = await response.json()
      console.log(data)
      setPokemons(data.results)
      
    } catch (error) {
      setError(error.message)
    } finally{
      setLoading(false)
    }
  }

  const handleSelect = (name: string) => {
  setSelected(name)
}

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">Pokemon App</h1>
      </header>
      {loading && <p className="text-center p-4 text-gray-600">Cargando...</p>}
      {error && <p className="text-center p-4 text-red-500">{error}</p>}
      <main className="container mx-auto">
        <PokemonList pokemons={pokemons} selected={selected} onSelect={handleSelect} />
      </main>
    </div>
  )
}

export default App
