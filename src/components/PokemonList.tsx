import type { PokemonListItem } from "../types/pokemon"
import PokemonCard from "./PokemonCard"

type Props ={
    pokemons: PokemonListItem[]
    selected: string | null
    onSelect: (name:string) => void
}

const PokemonList = ({pokemons, selected,onSelect}:Props) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-4 justify-items-center">
        {pokemons.map((pokemon) => (
            <PokemonCard
                key={pokemon.name}
                name={pokemon.name}
                selected={selected === pokemon.name}
                onClick={() => onSelect(pokemon.name)}
            />
            ))}
    </div>
  )
}

export default PokemonList