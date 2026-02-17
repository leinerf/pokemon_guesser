import axios from "axios";
import fs from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(
    import.meta.url));

const jsonData = JSON.parse(fs.readFileSync(__dirname + '/pokemon.json', 'utf8'));

function getRandomPokemon() {
    const totalPokemon = jsonData.results.length;
    const randomIndex = Math.floor(Math.random() * totalPokemon);
    const pokemon = jsonData.results[randomIndex];
    return pokemon;
}

function getMultipleRandomPokemon(count) {
    let nameSet = new Set();
    let result = [];
    while (result.length < count) {
        let pokemon = getRandomPokemon();
        if (nameSet.has(pokemon.name)) {
            continue;
        }
        nameSet.add(pokemon.name);
        result.push(pokemon);
    }
    return result
}

async function createPokemonQuiz(count) {
    // {image, correct_name, names }
    let result = []
    while (result.length < count) {
        const pokemons = getMultipleRandomPokemon(4);
        const correctPokemon = pokemons[Math.floor(Math.random() * 4)];
        const names = []
        for (let i = 0; i < pokemons.length; i++) {
            names.push(pokemons[i].name);
        }
        const image = await _getPokemonImage(correctPokemon)
        if (image === "image_not_found") {
            console.log("could not pull image check if api endpoint is working");
            return []
        }

        result.push({ image: image, answer: correctPokemon.name, names: names })
    }
    return result;
}

async function _getPokemonImage(pokemon) {
    try {
        const response = await axios.get(pokemon.url);
        const pokemonData = response.data;
        const pokemonImage = pokemonData.sprites.front_default;
        return pokemonImage;
    } catch (error) {
        console.log(error.message);
        return "image_not_found";
    }
}

export { getRandomPokemon, getMultipleRandomPokemon, createPokemonQuiz }

// console.log(getRandomPokemon());
// console.log(getMultipleRandomPokemon(40));
// let pokemon = getRandomPokemon();
// console.log(await _getPokemonImage(pokemon));
// console.log(await createPokemonQuiz(5));