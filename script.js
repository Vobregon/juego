const inputIntento = document.getElementById("inputIntento");
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');

console.log("Elementos encontrados:", inputIntento, btnAdivinar, mensaje);



function mostrarMensaje(texto, color){
mensaje.textContent = texto;
mensaje.style.color = color;
}

mostrarMensaje("Bienvenido al juego ", "#e94568");

let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];

console.log("(DEBUG) Numero Secreto:", numeroSecreto);

function obtenerPista(inputIntento, numeroSecreto) {
    let diferencia = Math.abs(inputIntento - numeroSecreto);

    if (diferencia <= 5) {
        return ' (¡Muy cerca! 🔥)';
    } else if (diferencia <= 15) {
        return ' (Caliente 🌤️)';
    } else {
        return ' (Frío ❄️)';
    }
}


function verificarIntento(){
  let valor = Number(inputIntento.value);
  if (isNaN(valor) || valor < 1 || valor >100 ) {
     mostrarMensaje("Ingrese un numero valido de 1 al 100", "orange");
     return;
}

 


intentos++;

contador.textContent = "intentos : " + intentos;
historialIntentos.push(valor);
historial.textContent = "Historial : " + historialIntentos.join(", ");


let pista = obtenerPista(valor, numeroSecreto);

if(valor === numeroSecreto){
  mostrarMensaje(" !Correcto! Era el" + numeroSecreto, '#00ff88');
  btnAdivinar.disabled = true;
  btnReiniciar.style.display = "inline-block";
  tarjeta.style.borderColor = '#00ff88';
  tarjeta.style.boxShadow = " 0 0 40px rgba(0,255,136,0.3)";

 
} else if (valor > numeroSecreto){
  mostrarMensaje("⚠️ Muy alto intenta mas bajo" + pista, "#ff6b6b")

} else{
  mostrarMensaje("⚠️ Muy bajo, intenta mas alto" + pista, "#4ecdc4")
}
inputIntento.value = "";
inputIntento.focus();

}

function reiniciarJuego(){
  numeroSecreto = Math.floor(Math.random() * 100)  + 1;
  intentos = 0;
  historialIntentos = [];
  contador.textContent = "Intentos : 0";
  historial.textContent = "Historial : ";
  mostrarMensaje("🎯​ ..!Nuevo juego Adivina el numero ..", "#e94560");

  btnAdivinar.disabled = false;
  btnReiniciar.style.display = "none";
  inputIntento.value = "";
  inputIntento.focus();

  tarjeta.style.borderColor = 'rgba(233, 69 ,96, 0.3)';
  tarjeta.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';

  console.log("(DEBUG) nuevo numero secreto:", numeroSecreto);
}


btnAdivinar.addEventListener("click", verificarIntento);
btnReiniciar.addEventListener("click", reiniciarJuego);
/*
// Suponiendo que tienes un input con id="miInput"
document.getElementById("miInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Evita que la página se recargue si está en un formulario
        miFuncionDelBoton(); // Llama a tu función aquí
    }​
});
*/
inputIntento.addEventListener("keydown", function(event) {
  // Verificamos si la tecla presionada es Enter y si el botón adivinar no está desactivado
  if (event.key === "Enter" && !btnAdivinar.disabled) {
    event.preventDefault(); // Evita que si está dentro de un formulario se recargue la página
    verificarIntento();     // Ejecuta tu función
  }
});