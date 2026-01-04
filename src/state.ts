import {createInterface, type Interface} from "readline";
import {getCommands} from "./commands.js";
import {PokeAPI, type Pokemon} from "./pokeapi.js";

export type State = {
    readline: Interface
    commands: Record<string, CLICommand>
    api: PokeAPI
    nextLocationsURL: string
    prevLocationsURL: string
    pokedex: Record<string, Pokemon>
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(cacheInterval: number): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    })

    return {
        readline: rl,
        commands: getCommands(),
        api: new PokeAPI(cacheInterval),
        nextLocationsURL: "",
        prevLocationsURL: "",
        pokedex: {}
    }
}