import { State } from "./state.js";

export async function commandMapb(state: State) {
  const { pokeAPI, prevLocationsURL } = state;

  if (!prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  const locations = await pokeAPI.fetchLocations(prevLocationsURL);

  state.nextLocationsURL = locations.next ?? undefined;
  state.prevLocationsURL = locations.previous ?? undefined;

  for (const location of locations.results) {
    console.log(location.name);
  }
}