import { State } from "../state.js";

export async function exploreLocation(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }

  const locationName = args[0];
  const locationDetails = await state.pokeApi.fetchLocation(locationName);

  console.log(`Exploring ${locationName}...`);
  console.log("Found Pokemon:");
  for (const encounter of locationDetails.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
