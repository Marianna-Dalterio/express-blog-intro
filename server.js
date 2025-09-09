//importo libreria express
const express = require("express");
//sintassi express x creazione server
const app = express()
const port = 3000

//array di oggetti posts 
const posts = [
    {
        id: 1,
        titolo: "Ciambellone",
        contenuto: "foto ciambellone",
        immagine: "images/ciambellone.jpeg",
        tags: [""]
    },
    {
        id: 2,
        titolo: "Cracker barbabietola ",
        contenuto: "",
        immagine: "images/cracker_barbabietola.jpeg",
        tags: [""]
    },
    {
        id: 3,
        titolo: "Pane fritto dolce",
        contenuto: "",
        immagine: "images/pane_fritto_dolce.jpeg",
        tags: [""]
    },
    {
        id: 4,
        titolo: "Pasta barbabietola",
        contenuto: "",
        immagine: "images/pasta_barbabietola.jpeg",
        tags: [""]
    },
    {
        id: 5,
        titolo: "Torta paesana",
        contenuto: "",
        immagine: "images/torta_paesana.jpeg",
        tags: [""]
    }
]

//asset statici
app.use(express.static("public"));

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

//route "/"
app.get('/', (req, res) => {
    res.send('Server del mio blog');

})

route "/bacheca"
app.get("/bacheca", (req, res) => {
    res.json(posts)
})


