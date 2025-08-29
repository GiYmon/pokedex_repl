import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./command/commands.js";
import { PokeAPI } from "./pokeapi.js";
import type { Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeApi: PokeAPI;
  nextLocationURL: string;
  previousLocationURL: string;
  caughtPokemon: Record<string, Pokemon>;
};

export function initState(cacheInterval: number): State {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    readline: readline,
    commands: getCommands(),
    pokeApi: new PokeAPI(cacheInterval),
    nextLocationURL: "",
    previousLocationURL: "",
    caughtPokemon: {},
  };
}
