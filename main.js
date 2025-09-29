const divOpcionesDeJuego = document.getElementById('div-opciones')
const btnSeleccionar = document.getElementById('btn-seleccionar')
const imgEnemigo = document.getElementById('img-opcion-selecionada-enemigo')
const spanEleccionEnemigo = document.getElementById('span-opcion-seleccionada-enemigo')
const spanVictoria = document.getElementById('spanVictoria')
const spanDerrota = document.getElementById('spanDerrota')

let opcionesDeJuego = []
let btnOpcionesDeJuego
let eleccionesInputs = []
let labelPiedra
let labelPapel
let labelTijera
let piedra
let papel
let tijera

let eleccionJugador
let eleccionPc
let victoriasActuales = parseInt(spanVictoria.textContent)
let derrotasActuales = parseInt(spanDerrota.textContent)

// CLASE OPCIONES DE PIEDRA, PAPEL Y TIJERAS
class OpcionesDeJuego{
    constructor(nombre, imagen, id, cardId){
        this.nombre = nombre
        this.imagen = imagen
        this.id = id
        this.cardId = cardId
    }
}

// OBJETOS CREADOS
let oPiedra = new OpcionesDeJuego("Piedra","img/img-rock.png","eleccion-piedra","card-piedra")
let oPapel = new OpcionesDeJuego("Papel","img/img-paper.png","eleccion-papel","card-papel")
let oTijera = new OpcionesDeJuego("Tijera","img/img-scissors.png","eleccion-tijera","card-tijera")
opcionesDeJuego.push(oPiedra,oPapel,oTijera)

function renderizarPagina(){
    opcionesDeJuego.forEach((opciones) =>{
        btnOpcionesDeJuego =`
        <label id="${opciones.cardId}" class="card-eleccion" for="${opciones.id}">
            <img class="img-card-eleccion" src="${opciones.imagen}" alt="#">
            <span class="nombre-eleccion" id="${opciones.nombre}">${opciones.nombre}</span>
            <input class ="input-radio" type="radio" id="${opciones.id}" name="opcion-juego">
        </label>
        `
        divOpcionesDeJuego.innerHTML += btnOpcionesDeJuego
    })
    labelPiedra = document.getElementById("card-piedra")
    labelPapel = document.getElementById("card-papel")
    labelTijera = document.getElementById("card-tijera")
    piedra = document.getElementById("eleccion-piedra")
    papel = document.getElementById("eleccion-papel")
    tijera = document.getElementById("eleccion-tijera")

    // Dar y quitar estilos a la card seleccionada
    const cards = document.querySelectorAll('.card-eleccion')
    cards.forEach(card =>{
        card.addEventListener('click',() =>{
            cards.forEach(c => c.classList.remove('card-seleccionada'))
            card.classList.add('card-seleccionada')
        })
    })
    
    btnSeleccionar.addEventListener('click', determinarEleccionJugador)
}

function determinarEleccionJugador(){
    opcionesDeJuego.forEach((opcion) => {
        const elementoInput = document.getElementById(opcion.id)
        if(elementoInput.checked){
            eleccionJugador = opcion.nombre
        }
    })
    console.log("Elección del jugador:", eleccionJugador)
    determinarEleccionEnemigo()
}

function aleatorio(min,max){
    return Math.floor(Math.random()*(max-min+1)+min)
}

function determinarEleccionEnemigo(){
    const numeroAleatorio = aleatorio(0,opcionesDeJuego.length -1)
    eleccionPc = opcionesDeJuego[numeroAleatorio].nombre
    imgEnemigo.src = opcionesDeJuego[numeroAleatorio].imagen
    spanEleccionEnemigo.innerHTML = opcionesDeJuego[numeroAleatorio].nombre
    console.log("Elección de la PC:", eleccionPc)
    combate()
}
function combate(){
   if(eleccionJugador === eleccionPc){

   }else if((eleccionJugador === "Piedra" && eleccionPc === "Tijera") || (eleccionJugador === "Papel" && eleccionPc === "Piedra") || (eleccionJugador === "Tijera" && eleccionPc === "Papel")){
        victoriasActuales += 1
        spanVictoria.innerHTML = victoriasActuales
    }else{
        derrotasActuales += 1
        spanDerrota.innerHTML = derrotasActuales 
    }
    validacionDePartida()
}

function validacionDePartida(){
    if(victoriasActuales >= 3){
        console.log("¡Ganaste la partida!")
        btnSeleccionar.disabled = true
        btnSeleccionar.classList.add('btn-final')
        btnSeleccionar.textContent = "¡Ganaste!"
    }else if(derrotasActuales >= 3){
        console.log("¡Perdiste la partida!")
        btnSeleccionar.disabled = true
        btnSeleccionar.classList.add('btn-final')
        btnSeleccionar.textContent = "¡Perdiste!"
    }
}
window.addEventListener("load", renderizarPagina)