import type {State} from "./state.js";

export async function commandInspect(state: State, ...args: string[]){
    if (args.length !== 1) {
        throw new Error("you must provide a pokemon name")
    }

    const pokemonName = args[0]
    const pokemon = state.pokedex[pokemonName]
    if (!pokemon) {
        throw new Error("you have not caught that pokemon");
    }

    const { name, height, weight, stats, types } = pokemon;
    console.log(`Name: ${name}`);
    console.log(`Height: ${height}`);
    console.log(`Weight: ${weight}`);
    console.log("Stats:")
    for (const { stat, base_stat } of stats) {
        console.log(` -${stat.name}: ${base_stat}`)
    }
    console.log("Types:")
    for (const { type } of types) {
        console.log(` - ${type.name}`)
    }
}