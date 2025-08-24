import type { State } from "../state.js";

export async function mapForward(state: State) {
  const locations = await state.pokeApi.fetchLocations(state.nextLocationURL);

  state.nextLocationURL = locations.next;
  state.previousLocationURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}

export async function mapBackward(state: State) {
  if (!state.previousLocationURL) {
    throw new Error("You're on the first page");
  }

  const locations = await state.pokeApi.fetchLocations(
    state.previousLocationURL
  );

  state.nextLocationURL = locations.next;
  state.previousLocationURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}
