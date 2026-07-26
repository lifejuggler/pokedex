import { createInterface } from "node:readline";
import { getCommands } from "./command.js";
import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(' ').filter(x => x.trim().length > 0)
}

export function startREPL(state: State) {
  try {
  const { rl, commands } = state;
  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = words[0];
    const commandFn = commands[command];
    if (commandFn) {
      await commandFn.callback(state, ...words.slice(1));
    } else {
      console.log(`Unknown command`);
    }

      rl.prompt();
    });
  } catch (error) {
    console.error(error);
    state.rl.close();
    process.exit(1);
  }
}