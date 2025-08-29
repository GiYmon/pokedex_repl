import type { Pokemon } from "src/pokeapi";
import { State } from "../state.js";

export async function inspectPokemon(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("You must provide a Pokémon name");
  }

  const name = args[0].toLowerCase();
  const pokemon = state.caughtPokemon[name];

  if (!pokemon) {
    throw new Error("you have not caught that pokemon");
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  printPokemonStats(pokemon);
  printPokemonTypes(pokemon);
}

function printPokemonStats(pokemon: Pokemon) {
  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }
}

function printPokemonTypes(pokemon: Pokemon) {
  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  -${type.type.name}`);
  }
}
