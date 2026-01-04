import * as readline from "node:readline";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().split(" ").filter(word => word !== "")
}

export function startREPL() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    })

    rl.prompt()
    rl.on("line", (line: string) => {
        const commands = cleanInput(line)
        if (!commands.length) {
            rl.prompt()
            return
        }

        console.log(`Your command was: ${commands[0]}`)
        rl.prompt()
    })
}