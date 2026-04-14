import { useEffect, useState } from "react"
import type { PokemonDetail } from "../types/pokemon"

type Props = {
    name: string
    selected?: boolean
    onClick?: () => void
}

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
    normal: { bg: "bg-gray-200", text: "text-gray-800", border: "border-gray-400" },
    fire: { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-400" },
    water: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-400" },
    electric: { bg: "bg-yellow-100", text: "text-yellow-700", border: "border-yellow-400" },
    grass: { bg: "bg-green-100", text: "text-green-700", border: "border-green-400" },
    ice: { bg: "bg-cyan-100", text: "text-cyan-700", border: "border-cyan-400" },
    fighting: { bg: "bg-red-200", text: "text-red-800", border: "border-red-500" },
    poison: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-400" },
    ground: { bg: "bg-amber-100", text: "text-amber-800", border: "border-amber-500" },
    flying: { bg: "bg-indigo-100", text: "text-indigo-700", border: "border-indigo-400" },
    psychic: { bg: "bg-pink-100", text: "text-pink-700", border: "border-pink-400" },
    bug: { bg: "bg-lime-100", text: "text-lime-700", border: "border-lime-400" },
    rock: { bg: "bg-stone-200", text: "text-stone-700", border: "border-stone-500" },
    ghost: { bg: "bg-violet-200", text: "text-violet-800", border: "border-violet-500" },
    dragon: { bg: "bg-indigo-200", text: "text-indigo-800", border: "border-indigo-600" },
    dark: { bg: "bg-zinc-300", text: "text-zinc-800", border: "border-zinc-600" },
    steel: { bg: "bg-slate-200", text: "text-slate-600", border: "border-slate-400" },
    fairy: { bg: "bg-rose-100", text: "text-rose-700", border: "border-rose-400" },
}

const STAT_COLORS: Record<string, string> = {
    hp: "bg-red-500",
    attack: "bg-orange-500",
    defense: "bg-yellow-500",
    "special-attack": "bg-blue-500",
    "special-defense": "bg-green-500",
    speed: "bg-pink-500",
}

const STAT_NAMES: Record<string, string> = {
    hp: "HP",
    attack: "ATK",
    defense: "DEF",
    "special-attack": "SP.ATK",
    "special-defense": "SP.DEF",
    speed: "SPD",
}

const API_URL = "https://pokeapi.co/api/v2/pokemon/"

const PokemonCard = ({ name, selected, onClick }: Props) => {

    const [detail, setDetail] = useState<PokemonDetail | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const[error,setError] = useState<string | null>(null)

    const getPokemon = async ()=>{
        try {
            setLoading(true)
            const response = await fetch(`${API_URL}${name}`)
            const data = await response.json()
            setDetail(data)
        } catch {
            setError("Ocurrio un error")
        } finally{
        setLoading(false)
        }
    }

    useEffect(()=>{
        getPokemon()
    },[name])

    const primaryType = detail?.types?.[0]?.type.name || "normal"
    const typeStyle = TYPE_COLORS[primaryType] || TYPE_COLORS.normal

    return (
        <div
            onClick={onClick}
            className={`relative p-4 w-48 text-center cursor-pointer rounded-2xl border-2 shadow-lg transition-all duration-200 hover:scale-105 ${
                selected 
                    ? `${typeStyle.border} ${typeStyle.bg}` 
                    : `border-gray-200 bg-white hover:border-gray-300`
            }`}
        >
            {loading && <p className="text-gray-500 text-sm">Cargando...</p>}
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {detail && (
            <>
                <div className="relative">
                    <span className="absolute top-0 right-0 text-xs font-bold text-gray-400">
                        #{String(detail.id).padStart(3, "0")}
                    </span>
                    <img
                        src={detail.sprites.front_default}
                        alt={name}
                        className="w-28 h-28 mx-auto drop-shadow-md"
                    />
                </div>
                
                <div className="flex flex-wrap justify-center gap-1 mt-2">
                    {detail.types.map((t) => {
                        const style = TYPE_COLORS[t.type.name] || TYPE_COLORS.normal
                        return (
                            <span 
                                key={t.type.name}
                                className={`px-2 py-0.5 text-xs font-semibold rounded-full capitalize ${style.bg} ${style.text}`}
                            >
                                {t.type.name}
                            </span>
                        )
                    })}
                </div>
            
                <h3 className="capitalize font-bold text-lg mt-2 text-gray-800">{name}</h3>
                
                {selected && (
                    <div className="mt-3 pt-3 border-t border-gray-300">
                        <div className="grid grid-cols-2 gap-2">
                            {detail.stats.map((s) => (
                                <div key={s.stat.name} className="text-left">
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-gray-500 font-medium">
                                            {STAT_NAMES[s.stat.name] || s.stat.name}
                                        </span>
                                        <span className="font-bold text-gray-700">{s.base_stat}</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-200 rounded-full mt-0.5 overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full ${STAT_COLORS[s.stat.name] || "bg-gray-400"}`}
                                            style={{ width: `${Math.min((s.base_stat / 255) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </>
            )}
        </div>
    )
}

export default PokemonCard