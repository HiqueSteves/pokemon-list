
import { useEffect, useState } from "react";
import "./PokemonList.css";

const pokemonTypes = [
    { value: "normal", label: "Normal" },
    { value: "fire", label: "Fogo" },
    { value: "water", label: "Água" },
    { value: "electric", label: "Elétrico" },
    { value: "grass", label: "Planta" },
    { value: "ice", label: "Gelo" },
    { value: "fighting", label: "Lutador" },
    { value: "poison", label: "Veneno" },
    { value: "ground", label: "Terra" },
    { value: "flying", label: "Voador" },
    { value: "psychic", label: "Psíquico" },
    { value: "bug", label: "Inseto" },
    { value: "rock", label: "Pedra" },
    { value: "ghost", label: "Fantasma" },
    { value: "dragon", label: "Dragão" },
    { value: "dark", label: "Sombrio" },
    { value: "steel", label: "Aço" },
    { value: "fairy", label: "Fada" }
];

export default function PokemonList() {
    const [pokemons, setPokemons] = useState([]);
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [loadingDetails, setLoadingDetails] = useState(false);

    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("");
    const [typePokemonNames, setTypePokemonNames] = useState(null);
    const [loadingType, setLoadingType] = useState(false);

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

    useEffect(() => {
        if (!selectedType) {
            setTypePokemonNames(null);
            return;
        }

        let active = true;

        async function loadType() {
            setLoadingType(true);

            try {
                const response = await fetch(
                    `https://pokeapi.co/api/v2/type/${selectedType}`
                );

                const data = await response.json();

                if (active) {
                    const names = new Set(
                        data.pokemon.map((item) => item.pokemon.name)
                    );

                    setTypePokemonNames(names);
                }
            } catch (error) {
                console.error("Erro ao carregar categoria:", error);

                if (active) {
                    setTypePokemonNames(new Set());
                }
            } finally {
                if (active) {
                    setLoadingType(false);
                }
            }
        }

        loadType();

        return () => {
            active = false;
        };
    }, [selectedType]);

    const filteredPokemons = pokemons.filter((pokemon) => {
        const matchesSearch = pokemon.name.includes(
            search.trim().toLowerCase()
        );

        const matchesType =
            !selectedType ||
            (typePokemonNames && typePokemonNames.has(pokemon.name));

        return matchesSearch && matchesType;
    });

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
                <div className="header-title">
                    <h1>Pokédex</h1>
                    <p>Explore os 151 primeiros Pokémon</p>
                </div>

                <div className="pokedex-filters">
                    <div className="search-box">
                        <span className="search-icon">⌕</span>

                        <input
                            type="text"
                            placeholder="Pesquisar Pokémon..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        className="type-select"
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                    >
                        <option value="">Todos os tipos</option>

                        {pokemonTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                                {type.label}
                            </option>
                        ))}
                    </select>
                </div>
            </header>

            <div className="pokemon-container">
                {filteredPokemons.map((pokemon) => {
                    const originalIndex = pokemons.findIndex(
                        (item) => item.name === pokemon.name
                    );

                    return (
                        <div
                            key={pokemon.name}
                            className="pokemon-card"
                            onClick={() => handlePokemonClick(pokemon)}
                        >
                            <span className="pokemon-number">
                                #{String(originalIndex + 1).padStart(3, "0")}
                            </span>

                            <img
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${originalIndex + 1}.png`}
                                alt={pokemon.name}
                            />

                            <h3>{pokemon.name}</h3>

                            <span className="card-action">
                                Ver detalhes
                            </span>
                        </div>
                    );
                })}
            </div>

            {loadingType && (
                <div className="loading-message">
                    Filtrando Pokémon...
                </div>
            )}

            {!loadingType && filteredPokemons.length === 0 && (
                <div className="no-results">
                    <h3>Nenhum Pokémon encontrado</h3>
                    <p>Tente pesquisar outro nome ou selecionar outra categoria.</p>
                </div>
            )}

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
