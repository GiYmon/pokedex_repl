import type { State } from "../state.js";

export async function listCaughtPokemon(state: State, ...args: string[]) {
  const caughtNames = Object.keys(state.caughtPokemon);
  if (caughtNames.length === 0) {
    console.log("You have not caught any Pokémon yet.");
    return;
  }

  console.log("Your Pokedex:");
  for (const name of caughtNames) {
    console.log(` - ${name}`);
  }
}
