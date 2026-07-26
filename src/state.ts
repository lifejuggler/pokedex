import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./command.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";


export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | undefined;
  prevLocationsURL: string | undefined;
  pokedex: Map<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });
  const pokeAPI = new PokeAPI();
  const nextLocationsURL = undefined;
  const prevLocationsURL = undefined;
  const pokedex = new Map<string, Pokemon>();
  return {
    rl,
    commands: getCommands(),
    pokeAPI,
    nextLocationsURL,
    prevLocationsURL,
    pokedex,
  };
}