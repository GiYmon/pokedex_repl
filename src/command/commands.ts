import { exit } from "./exit.js";
import { help } from "./help.js";
import { mapForward, mapBackward } from "./map.js";
import { exploreLocation } from "./explore.js";

import type { CLICommand } from "../state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: help,
    },
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: exit,
    },
    map: {
      name: "map",
      description: "Get the next page of locations",
      callback: mapForward,
    },
    mapb: {
      name: "mapb",
      description: "Get the previous page of locations",
      callback: mapBackward,
    },
    explore: {
      name: "explore <location_name>",
      description: "Explore a location",
      callback: exploreLocation,
    },
  };
}
