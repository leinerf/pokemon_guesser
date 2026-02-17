import express from 'express';
import { createPokemonQuiz } from './modules/pokemon.js';

const app = express();
app.use(express.static('public'));

app.get('/', async(req, res) => {

    const data = await createPokemonQuiz(1);
    res.render("index.ejs", {...data[0] });
})

app.listen(3000, () => {
    console.log("listening on http://localhost:3000");
})