const container = document.getElementById("pokemonContainer")
const search = document.getElementById("search")

let pokemonList = []

async function cargarPokemon(){

let res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1026")

let data = await res.json()

pokemonList = data.results

mostrarPokemon(pokemonList)

}

function mostrarPokemon(lista){

container.innerHTML=""

lista.forEach(pokemon => {

let id = pokemon.url.split("/")[6]

let card = document.createElement("div")

card.classList.add("card")

card.innerHTML = `
<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png">
<p>${pokemon.name}</p>
`

card.onclick = () => verPokemon(pokemon.name)

container.appendChild(card)

})

}

async function verPokemon(nombre){

let res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)

let data = await res.json()
let habilidades = data.abilities
.map(a => a.ability.name)
.join(", ")


let panel = document.getElementById("pokemonInfo")

panel.style.display = "block"

panel.innerHTML = `
<button class="closeBtn" onclick="cerrarPanel()">X</button>

<div class="infoContent">

<img src="${data.sprites.front_default}">

<div>
<h2>${data.name.toUpperCase()}</h2>
<p><b>ID:</b> ${data.id}</p>
<p><b>Altura:</b> ${data.height}</p>
<p><b>Peso:</b> ${data.weight}</p>
<p><b>Tipo:</b> ${data.types[0].type.name}</p>

</div>

</div>
`

}

function cerrarPanel(){
document.getElementById("pokemonInfo").style.display="none"
}

search.addEventListener("input", () => {

let texto = search.value.toLowerCase()

let filtrados = pokemonList.filter(p => {

let id = p.url.split("/")[6]

return p.name.includes(texto) || id.includes(texto)

})

mostrarPokemon(filtrados)

})

cargarPokemon()