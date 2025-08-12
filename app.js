let numeroSecreto = 0
let intentos = 0
function asignarTextoElemento(elemento , texto){
    let elementoHTML = document.querySelector(elemento) 
   elementoHTML.innerHTML = texto 
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById(`valorUsuario`).value)
  
    if(numeroDeUsuario === numeroSecreto){
      asignarTextoElemento(`p`, `Acertaste el numero en ${intentos} ${intentos === 1? `vez`: `veces`}`)
      document.querySelector(`#reiniciar`).removeAttribute(`disabled`)
    } else { 
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento(`p`, `El numero secreto es menor`)
        } else {
            asignarTextoElemento(`p`, `El numero secreto es mayor`)
        } 
        intentos ++
        limpiarCaja() 
    }
    return 
}

function limpiarCaja(){
    document.querySelector(`#valorUsuario`).value = ""
    
}

function generarNumeroSecreto(){
    return Math.floor(Math.random()*10 + 1)
}

function condicionesIniciales(){
    asignarTextoElemento(`h1`, `Juego del numero secreto`)
    asignarTextoElemento(`p`, `Indica un numero del 1 al 10`)
    numeroSecreto = generarNumeroSecreto()
    console.log(numeroSecreto)
    intentos = 1
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja()
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales() 
    //deshabilitar el boton de nuevo juego
    document.getElementById(`reiniciar`).setAttribute(`disabled`, `true`)
}

    condicionesIniciales()