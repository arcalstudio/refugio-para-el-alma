
// ===== REFLEXIONES FAVORITAS =====

const botonesFavoritos = document.querySelectorAll(".boton-favorito");

let reflexionesFavoritas = [];

try {
    reflexionesFavoritas = JSON.parse(
        localStorage.getItem("refugio-favoritas") || "[]"
    );

    if (!Array.isArray(reflexionesFavoritas)) {
        reflexionesFavoritas = [];
    }
} catch {
    reflexionesFavoritas = [];
}

// Actualizar la apariencia del corazón

function actualizarFavorito(boton) {

    const id = boton.dataset.favorito;

    const guardada = reflexionesFavoritas.includes(id);

    boton.classList.toggle("activo", guardada);

    boton.textContent = guardada
        ? "❤️ Guardada en favoritas"
        : "🤍 Guardar en favoritas";

    boton.setAttribute("aria-pressed", String(guardada));
}

// Funcionamiento de los botones

botonesFavoritos.forEach(boton => {

    actualizarFavorito(boton);

    boton.addEventListener("click", () => {

        const id = boton.dataset.favorito;

        if (reflexionesFavoritas.includes(id)) {

            reflexionesFavoritas = reflexionesFavoritas.filter(
                favorito => favorito !== id
            );

        } else {

            reflexionesFavoritas.push(id);

        }

        try {
            localStorage.setItem(
                "refugio-favoritas",
                JSON.stringify(reflexionesFavoritas)
            );
        } catch (error) {
            console.warn("No se pudieron guardar las favoritas.", error);
        }

        actualizarFavorito(boton);

    });

});


// ===== FILTRO DE REFLEXIONES FAVORITAS =====

const botonesFiltro = document.querySelectorAll(".filtro-boton");

let filtroActual = "todas";

function actualizarFiltro() {

    let total = 0;

    botonesFavoritos.forEach(boton => {

        const tarjeta = boton.closest(".tarjeta");

        const guardada = reflexionesFavoritas.includes(
            boton.dataset.favorito
        );

        if (guardada) {
            total++;
        }

        tarjeta.hidden =
            filtroActual === "favoritas" && !guardada;

    });

    document.getElementById("total-favoritas")
        .textContent = total;

    document.getElementById("favoritas-vacias")
        .hidden = !(filtroActual === "favoritas" && total === 0);

}

// Cambiar entre todas y favoritas

botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        filtroActual = boton.dataset.filtro;

        botonesFiltro.forEach(b => {

            const seleccionado = b === boton;

            b.classList.toggle("activo", seleccionado);

            b.setAttribute(
                "aria-pressed",
                String(seleccionado)
            );

        });

        actualizarFiltro();

    });

});

// Actualizar el filtro al guardar o quitar un corazón

botonesFavoritos.forEach(boton => {

    boton.addEventListener("click", actualizarFiltro);

});

// Recuperar el contador al entrar en la página

actualizarFiltro();
