
const sobre = document.getElementById("sobre");
const carta = sobre.querySelector(".carta");
const mensaje = document.getElementById("mensaje");
const botonCerrar = document.getElementById("cerrarCarta");

const padreOriginal = carta.parentElement;

let abierta = false;
let animando = false;
let marcador = null;
let estiloOriginal = null;

// ABRIR CARTA
sobre.addEventListener("click", () => {

    if (abierta || animando) return;

    animando = true;
    abierta = true;

    // Guardar estilos originales
    estiloOriginal = carta.getAttribute("style");

    // Crear marcador invisible en el lugar original
    marcador = document.createElement("div");
    marcador.className = "carta";
    marcador.style.visibility = "hidden";
    marcador.style.pointerEvents = "none";

    padreOriginal.insertBefore(marcador, carta);

    // Obtener posición exacta
    const posicion = marcador.getBoundingClientRect();

    // Sacar carta del sobre
    document.body.appendChild(carta);

    Object.assign(carta.style, {
        position: "fixed",
        left: posicion.left + "px",
        top: posicion.top + "px",
        width: posicion.width + "px",
        height: posicion.height + "px",
        bottom: "auto",
        margin: "0",
        zIndex: "99999",
        boxSizing: "border-box",
        transform: "none",
        transition: "none",
        borderRadius: "8px"
    });

    sobre.classList.add("abierto");
    mensaje.textContent = "";

    carta.getBoundingClientRect();

    requestAnimationFrame(() => {

        carta.style.transition = "all 1.2s ease";

        carta.style.left = "0px";
        carta.style.top = "0px";
        carta.style.width = "100vw";
        carta.style.height = "100dvh";
        carta.style.padding = "50px";
        carta.style.borderRadius = "0";

        botonCerrar.style.display = "block";

        setTimeout(() => {
            animando = false;
        }, 1250);

    });

});

// CERRAR CARTA
botonCerrar.addEventListener("click", (e) => {

    e.stopPropagation();

    if (!abierta || animando) return;

    animando = true;

    // Obtener la posición REAL del lugar del sobre
    const destino = marcador.getBoundingClientRect();

    // Animar hacia el sobre
    carta.style.transition = "all 1.2s ease";

    carta.style.left = destino.left + "px";
    carta.style.top = destino.top + "px";
    carta.style.width = destino.width + "px";
    carta.style.height = destino.height + "px";

    carta.style.padding = "15px";
    carta.style.borderRadius = "5px";

    mensaje.textContent = "";

    setTimeout(() => {

        // Reemplazar el marcador por la carta
        marcador.replaceWith(carta);

        // Restaurar estilos originales
        if (estiloOriginal === null) {
            carta.removeAttribute("style");
        } else {
            carta.setAttribute("style", estiloOriginal);
        }

        sobre.classList.remove("abierto");

        botonCerrar.style.display = "none";

        marcador = null;
        abierta = false;
        animando = false;

    }, 1250);

});

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");

botonMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        botonMusica.textContent = "♫ Pausar música";
    } else {
        musica.pause();
        botonMusica.textContent = "♫ Reproducir música";
    }
});