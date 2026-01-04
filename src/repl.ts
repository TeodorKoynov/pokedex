import { createInterface } from "readline";
import {getCommands} from "./commands.js";

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    })

    rl.prompt()

    rl.on("line", (line: string) => {
        const input = cleanInput(line)
        if (!input.length) {
            rl.prompt()
            return
        }

        const commandName = input[0]

        const commands = getCommands()
        const cmd = commands[commandName]
        if (!cmd) {
            console.log(
                `Unknown command: "${commandName}". Type "help" for a list of commands.`,
            )
            rl.prompt()
            return
        }

        try {
            cmd.callback(commands)
        } catch (e) {
            console.log(e);
        }

        rl.prompt()
    })
}

export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().split(" ").filter(word => word !== "")
}
