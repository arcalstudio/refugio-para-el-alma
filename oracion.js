
// ===== A SOLAS CON DIOS =====

const relojOracion = document.getElementById("reloj-oracion");
const mensajeOracion = document.getElementById("mensaje-oracion");

const botonesTiempo = document.querySelectorAll(
    ".tiempos-oracion button"
);

let minutosElegidos = 5;
let segundosRestantes = 300;
let intervaloOracion = null;
let horaFinal = 0;

// Mostrar el tiempo restante

function actualizarReloj() {

    const minutos = Math.floor(segundosRestantes / 60);
    const segundos = segundosRestantes % 60;

    relojOracion.textContent =
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");

}

// Detener el reloj

function detenerReloj() {
    clearInterval(intervaloOracion);
    intervaloOracion = null;
}

// Elegir la duración de la oración

function seleccionarTiempo(minutos) {

    detenerReloj();

    minutosElegidos = minutos;
    segundosRestantes = minutos * 60;

    botonesTiempo.forEach(boton => {

        const seleccionado =
            Number(boton.dataset.minutos) === minutos;

        boton.classList.toggle("activo", seleccionado);

        boton.setAttribute(
            "aria-pressed",
            String(seleccionado)
        );

    });

    mensajeOracion.textContent = "Aquí no hay prisa.";

    actualizarReloj();
}

botonesTiempo.forEach(boton => {

    boton.addEventListener("click", () => {

        seleccionarTiempo(Number(boton.dataset.minutos));

    });

});

// Actualizar la cuenta regresiva

function avanzarOracion() {

    segundosRestantes = Math.max(
        0,
        Math.ceil((horaFinal - Date.now()) / 1000)
    );

    actualizarReloj();

    if (segundosRestantes === 0) {

        detenerReloj();

        mensajeOracion.textContent =
            "Que la paz de Dios permanezca en tu corazón y te acompañe durante todo el día. Amén. 🌿";

    }
}

// Comenzar o continuar

document.getElementById("iniciar-oracion")
    .addEventListener("click", () => {

        if (intervaloOracion !== null) return;

        if (segundosRestantes === 0) {
            segundosRestantes = minutosElegidos * 60;
        }

        horaFinal = Date.now() + segundosRestantes * 1000;

        mensajeOracion.textContent =
            "Este momento es para ti y Dios. 🙏";

        actualizarReloj();

        intervaloOracion = setInterval(avanzarOracion, 250);

    });

// Pausar

document.getElementById("pausar-oracion")
    .addEventListener("click", () => {

        if (intervaloOracion === null) return;

        avanzarOracion();
        detenerReloj();

        if (segundosRestantes > 0) {
            mensajeOracion.textContent =
                "Continúa cuando estés preparado.";
        }

    });

// Reiniciar

document.getElementById("reiniciar-oracion")
    .addEventListener("click", () => {

        seleccionarTiempo(minutosElegidos);

    });

// Seleccionar cinco minutos inicialmente

seleccionarTiempo(5);
// ===== CAMBIO DE PAISAJE SEGÚN EL MODO =====

const imagenOracion = document.getElementById("imagen-oracion");

function actualizarPaisajeOracion() {
    const modoNoche = document.body.classList.contains("modo-noche");

    imagenOracion.src = modoNoche
        ? "imagenes/oracion-noche.jpg"
        : "imagenes/oracion-dia.jpg";

    imagenOracion.alt = modoNoche
        ? "Paisaje nocturno tranquilo para un momento de oración"
        : "Paisaje de amanecer tranquilo para un momento de oración";
}

actualizarPaisajeOracion();

const observadorModo = new MutationObserver(() => {
    actualizarPaisajeOracion();
});

observadorModo.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"]
});