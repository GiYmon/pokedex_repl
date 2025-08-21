import type { State } from "../state.js";

export function exit(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.readline.close();
  process.exit(0);
}
