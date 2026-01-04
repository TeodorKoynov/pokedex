import type {State} from "./state.js";

export function startREPL(state: State) {
    state.readline.prompt()

    state.readline.on("line", async (line: string) => {
        const input = cleanInput(line)
        if (!input.length) {
            state.readline.prompt()
            return
        }

        const commandName = input[0]
        const args = input.slice(1);

        const cmd = state.commands[commandName]
        if (!cmd) {
            console.log(
                `Unknown command: "${commandName}". Type "help" for a list of commands.`,
            )
            state.readline.prompt()
            return
        }

        try {
            await cmd.callback(state, ...args)
        } catch (e) {
            console.log((e as Error).message);
        }

        state.readline.prompt()
    })
}

export function cleanInput(input: string): string[] {
    return input.toLowerCase().trim().split(" ").filter(word => word !== "")
}
