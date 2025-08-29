import type { State } from "../state.js";

export async function catchPokemon(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("You must provide a Pokémon name");
  }

  const name = args[0].toLowerCase();
  const pokemon = await state.pokeApi.fetchPokemon(name);

  console.log(`Throwing a Pokeball at ${name}...`);

  const baseExp = pokemon.base_experience;
  const catchProbability = Math.max(0.1, Math.min(0.9, 1 - baseExp / 400));

  if (Math.random() > catchProbability) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }

  console.log(`${pokemon.name} was caught!`);
  console.log("You may now inspect it with the inspect command.");
  state.caughtPokemon[pokemon.name] = pokemon;
}
