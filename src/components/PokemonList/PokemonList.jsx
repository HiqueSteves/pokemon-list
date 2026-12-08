
import { useEffect, useState } from "react";
import "./PokemonList.css";

export default function PokemonList() {
    const [pokemons, setPokemons] = useState([]);
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [loadingDetails, setLoadingDetails] = useState(false);

    useEffect(() => {
        async function loadPokemons() {
            try {
                const response = await fetch(
                    "https://pokeapi.co/api/v2/pokemon?limit=151"
                );

                const data = await response.json();
                setPokemons(data.results);
            } catch (error) {
                console.error("Erro ao carregar Pokémon:", error);
            }
        }

        loadPokemons();
    }, []);

    async function handlePokemonClick(pokemon) {
        setSelectedPokemon(null);
        setLoadingDetails(true);

        try {
            const response = await fetch(pokemon.url);
            const data = await response.json();

            setSelectedPokemon(data);
        } catch (error) {
            console.error("Erro ao carregar detalhes:", error);
        } finally {
            setLoadingDetails(false);
        }
    }

    function closePokemonDetails() {
        setSelectedPokemon(null);
    }

    return (
        <div className="pokedex">

            <header className="pokedex-header">
                <h1>Pokédex</h1>
                <p>Explore os 151 primeiros Pokémon</p>
            </header>


            <div className="pokemon-container">
                {pokemons.map((pokemon, index) => (
                    <div
                        key={pokemon.name}
                        className="pokemon-card"
                        onClick={() => handlePokemonClick(pokemon)}
                    >
                        <span className="pokemon-number">
                            #{String(index + 1).padStart(3, "0")}
                        </span>

                        <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                            alt={pokemon.name}
                        />

                        <h3>{pokemon.name}</h3>

                        <span className="card-action">
                            Ver detalhes
                        </span>
                    </div>
                ))}
            </div>



            {loadingDetails && (
                <div className="loading-message">
                    Carregando informações do Pokémon...
                </div>
            )}


            {selectedPokemon && (
                <div
                    className="pokemon-overlay"
                    onClick={closePokemonDetails}
                >
                    <div
                        className="pokemon-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="close-modal"
                            onClick={closePokemonDetails}
                        >
                            ✕
                        </button>


                        <div className="modal-image">
                            <span className="modal-number">
                                #{String(selectedPokemon.id).padStart(3, "0")}
                            </span>

                            <img
                                src={
                                    selectedPokemon.sprites.other[
                                        "official-artwork"
                                    ].front_default ||
                                    selectedPokemon.sprites.front_default
                                }
                                alt={selectedPokemon.name}
                            />

                            <h2>{selectedPokemon.name}</h2>

                            <div className="types">
                                {selectedPokemon.types.map((type) => (
                                    <span
                                        key={type.type.name}
                                        className={`type-badge ${type.type.name}`}
                                    >
                                        {type.type.name}
                                    </span>
                                ))}
                            </div>
                        </div>


                        <div className="modal-info">

                            <h2>Informações</h2>

                            <div className="pokemon-info">
                                <div>
                                    <strong>Altura</strong>
                                    <span>
                                        {selectedPokemon.height / 10} m
                                    </span>
                                </div>

                                <div>
                                    <strong>Peso</strong>
                                    <span>
                                        {selectedPokemon.weight / 10} kg
                                    </span>
                                </div>
                            </div>

                            <h3>Habilidades</h3>

                            <div className="abilities">
                                {selectedPokemon.abilities.map((ability) => (
                                    <span key={ability.ability.name}>
                                        {ability.ability.name.replace("-", " ")}
                                    </span>
                                ))}
                            </div>

                            <h3>Status base</h3>

                            <div className="stats">
                                {selectedPokemon.stats.map((stat) => (
                                    <div
                                        className="stat-row"
                                        key={stat.stat.name}
                                    >
                                        <span>{stat.stat.name}</span>

                                        <div className="stat-bar">
                                            <div
                                                style={{
                                                    width: `${Math.min(
                                                        stat.base_stat / 255 * 100,
                                                        100
                                                    )}%`
                                                }}
                                            />
                                        </div>

                                        <strong>{stat.base_stat}</strong>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
