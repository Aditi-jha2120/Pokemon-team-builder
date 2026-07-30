export const typeWeaknesses = {
  normal: ["fighting"],
  fire: ["water", "ground", "rock"],
  water: ["electric", "grass"],
  electric: ["ground"],
  grass: ["fire", "ice", "poison", "flying", "bug"],
  ice: ["fire", "fighting", "rock"],
  fighting: ["flying", "psychic"],
  poison: ["ground", "psychic"],
  ground: ["water", "grass", "ice"],
  flying: ["electric", "ice", "rock"],
  psychic: ["bug"],
  bug: ["fire", "flying", "rock"],
  rock: ["water", "grass", "fighting", "ground"],
  ghost: ["ghost"],
  dragon: ["ice", "dragon"],
};

export function getTeamWeaknesses(team) {
  const weaknessCounts = {};

  team.forEach((pokemon) => {
    const types = pokemon.types.map((t) => t.type.name);
    types.forEach((type) => {
      const weaknesses = typeWeaknesses[type] || [];
      weaknesses.forEach((weakness) => {
        weaknessCounts[weakness] = (weaknessCounts[weakness] || 0) + 1;
      });
    });
  });

  return weaknessCounts;
}
