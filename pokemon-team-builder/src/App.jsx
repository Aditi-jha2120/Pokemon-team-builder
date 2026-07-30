import { useState, useEffect } from "react";
import { getTeamWeaknesses } from "./typeChart";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [team, setTeam] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((response) => response.json())
      .then((data) => {
        const detailRequests = data.results.map((pokemon) =>
          fetch(pokemon.url).then((res) => res.json()),
        );
        return Promise.all(detailRequests);
      })
      .then((detailedPokemonList) => {
        setPokemonList(detailedPokemonList);
        setIsLoading(false);
      });
  }, []);

  const filteredPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.includes(searchTerm.toLowerCase()),
  );
  const teamWeaknesses = getTeamWeaknesses(team);

  const removeFromTeam = (pokemonId) => {
    setTeam(team.filter((pokemon) => pokemon.id !== pokemonId));
  };

  const addToTeam = (pokemon) => {
    if (team.length >= 6) {
      alert("Your team is full! Remove a Pokémon first.");
      return;
    }
    if (team.some((member) => member.id === pokemon.id)) {
      alert(`${pokemon.name} is already on your team.`);
      return;
    }
    setTeam([...team, pokemon]);
  };

  const getStat = (pokemon, statName) => {
    const stat = pokemon.stats.find((s) => s.stat.name === statName);
    return stat ? stat.base_stat : 0;
  };

  if (isLoading) {
    return (
      <div className="app">
        <h1>Pokémon Team Builder</h1>
        <p className="loading-text">Loading Pokédex data...</p>
      </div>
    );
  }
  return (
    <div className="app">
      <h1>Pokémon Team Builder</h1>
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="team-section">
        <h2>Your Team ({team.length}/6)</h2>
        {Object.keys(teamWeaknesses).length > 0 && (
          <div className="weakness-panel">
            <p className="weakness-label">Team weak points:</p>
            <div className="weakness-badges">
              {Object.entries(teamWeaknesses)
                .sort((a, b) => b[1] - a[1])
                .map(([type, count]) => (
                  <span key={type} className={`weakness-badge type-${type}`}>
                    {type} × {count}
                  </span>
                ))}
            </div>
          </div>
        )}
        <div className="team-slots">
          {team.length === 0 ? (
            <p className="empty-state">
              Click a Pokémon below to add it to your team.
            </p>
          ) : (
            team.map((pokemon) => (
              <div
                key={pokemon.id}
                className="pokemon-card team-card"
                onClick={() => removeFromTeam(pokemon.id)}
              >
                <span className="remove-badge">×</span>
                <img src={pokemon.sprites.front_default} alt={pokemon.name} />
                <p>{pokemon.name}</p>
              </div>
            ))
          )}
        </div>
        {team.length >= 2 && (
          <div className="stat-comparison">
            <h3>Stat Comparison</h3>
            <table>
              <thead>
                <tr>
                  <th>Pokémon</th>
                  <th>HP</th>
                  <th>Attack</th>
                  <th>Defense</th>
                  <th>Sp. Atk</th>
                  <th>Sp. Def</th>
                  <th>Speed</th>
                </tr>
              </thead>
              <tbody>
                {team.map((pokemon) => (
                  <tr key={pokemon.id}>
                    <td className="stat-name-cell">{pokemon.name}</td>
                    <td>{getStat(pokemon, "hp")}</td>
                    <td>{getStat(pokemon, "attack")}</td>
                    <td>{getStat(pokemon, "defense")}</td>
                    <td>{getStat(pokemon, "special-attack")}</td>
                    <td>{getStat(pokemon, "special-defense")}</td>
                    <td>{getStat(pokemon, "speed")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div className="pokemon-grid">
        {filteredPokemon.map((pokemon) => (
          <div
            key={pokemon.id}
            className="pokemon-card"
            onClick={() => addToTeam(pokemon)}
          >
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <p>{pokemon.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
