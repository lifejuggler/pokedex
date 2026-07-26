import { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
  const { pokeAPI, pokedex } = state;
  console.log(`Throwing a Pokeball at ${pokemonName}...`)
  const pokemon = await pokeAPI.fetchPokemon(pokemonName);
  const catchChance = Math.random() * pokemon.base_experience
  if (catchChance < 10) {
    pokedex.set(pokemonName, pokemon)
    console.log(`${pokemonName} was caught!`)
  } else {
    console.log(`${pokemonName} escaped!`)
  }
}