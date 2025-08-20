import { exit } from "./exit.js";
import { help } from "./help.js";

import type { CLICommand } from "./command.js";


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
  };
}
