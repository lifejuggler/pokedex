import { State } from "./state.js";

export async function commandMap(state: State) {
  const { pokeAPI, nextLocationsURL } = state;
  const locations = await pokeAPI.fetchLocations(nextLocationsURL);

  state.nextLocationsURL = locations.next ?? undefined;
  state.prevLocationsURL = locations.previous ?? undefined;

  for (const location of locations.results) {
    console.log(location.name);
  }
}