import { State } from "./state.js";

export async function commandExplore(state: State, locationName: string) {
  const { pokeAPI } = state;
  console.log(`Exploring ${locationName}...`);
  const pokemonEncounters = await pokeAPI.fetchLocation(locationName);
  console.log('Found Pokemon:')
  for (const pokemon of pokemonEncounters.pokemon_encounters) {
    console.log(`- ${pokemon.pokemon.name}`);
  }
}