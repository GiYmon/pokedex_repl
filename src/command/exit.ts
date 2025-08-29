import type { State } from "../state.js";

export async function exit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.readline.close();
  state.pokeApi.closeCache();
  process.exit(0);
}
