
// ===== MODO NOCTURNO =====

const botonNoche = document.getElementById("modo-nocturno");

function aplicarModo(nocturno) {

    document.body.classList.toggle("modo-noche", nocturno);

    botonNoche.textContent = nocturno ? "☀️" : "🌙";

    botonNoche.setAttribute("aria-pressed", nocturno);

    botonNoche.setAttribute(
        "aria-label",
        nocturno ? "Activar modo claro" : "Activar modo nocturno"
    );

}

// Recuperar la apariencia guardada

const modoGuardado = localStorage.getItem("modo-refugio");

aplicarModo(modoGuardado === "noche");

// Cambiar la apariencia al presionar el botón

botonNoche.addEventListener("click", () => {

    const nocturno = !document.body.classList.contains("modo-noche");

    aplicarModo(nocturno);

    localStorage.setItem(
        "modo-refugio",
        nocturno ? "noche" : "claro"
    );

});
