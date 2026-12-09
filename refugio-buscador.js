/* Refugio para el alma — buscador y categorías.
   Cargar una vez, después de favoritas.js, en index.html. */
(() => {
    "use strict";

    const categorias = {
        "renacimiento": ["esperanza", "fortaleza"],
        "restauracion": ["esperanza", "fortaleza"],
        "fuerza-para-seguir": ["fortaleza", "fe"],
        "donde-nadie-ha-pisado": ["fe", "esperanza"],
        "palabras-tienen-poder": ["amor", "paz"],
        "vas-a-vencer": ["fortaleza", "fe"],
        "la-fe": ["fe", "esperanza"],
        "ensenanzas-de-dios": ["fe", "paz"],
        "pan-en-paz": ["paz", "gratitud", "amor"],
        "alguien-ora-por-ti": ["fe", "amor"],
        "dios-es-tu-socio": ["fe", "fortaleza", "esperanza"],
        "dios-es-suficiente": ["fe", "fortaleza", "paz"],
        "cuida-tus-tesoros": ["amor", "fortaleza"],
        "gratitud-a-dios": ["gratitud", "fe"]
    };

    const etiquetas = {
        fe: "Fe", esperanza: "Esperanza", amor: "Amor",
        fortaleza: "Fortaleza", gratitud: "Gratitud", paz: "Paz"
    };

    function normalizar(texto) {
        return String(texto || "").normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function iniciarBuscador() {
        const vista = document.getElementById("vista-reflexiones");
        if (!vista || vista.querySelector("#refugio-buscador")) return;
        const intro = vista.querySelector(".intro");
        const tarjetas = Array.from(vista.querySelectorAll("article.tarjeta"));
        if (!intro || !tarjetas.length) return;

        const estilo = document.createElement("style");
        estilo.textContent = `
            #vista-reflexiones .refugio-filtro-oculta { display: none !important; }
            #refugio-buscador {
                box-sizing: border-box; max-width: 680px;
                margin: 1.2rem auto 0; padding: 1rem;
                border: 1px solid rgba(110, 140, 110, .40);
                border-radius: 16px; text-align: left;
            }
            #refugio-buscador .rb-controles {
                display: grid; grid-template-columns: 1fr 1fr; gap: .75rem;
                align-items: end;
            }
            #refugio-buscador label {
                display: grid; gap: .35rem; font-weight: 600;
                font-size: .95rem; min-width: 0;
            }
            #refugio-buscador input, #refugio-buscador select {
                box-sizing: border-box; width: 100%; min-width: 0;
                border: 1px solid #829782; border-radius: 9px;
                padding: .7rem; font: inherit; color: inherit;
                background: transparent; color-scheme: light dark;
            }
            #refugio-buscador select option { color: CanvasText; background: Canvas; }
            #refugio-buscador .rb-acciones {
                display: flex; align-items: center; justify-content: space-between;
                flex-wrap: wrap; gap: .65rem; margin-top: .75rem;
            }
            #refugio-buscador .rb-limpiar {
                font: inherit; font-size: .9rem; padding: .5rem .8rem;
                color: inherit; background: transparent;
                border: 1px solid #829782; border-radius: 9px; cursor: pointer;
            }
            #refugio-buscador .rb-estado { margin: 0; font-size: .9rem; }
            #refugio-buscador :focus-visible { outline: 2px solid #5e9e72; outline-offset: 3px; }
            @media (max-width: 540px) {
                #refugio-buscador .rb-controles { grid-template-columns: 1fr; }
            }
        `;
        document.head.appendChild(estilo);

        const panel = document.createElement("section");
        panel.id = "refugio-buscador";
        panel.setAttribute("aria-label", "Buscar y filtrar reflexiones");
        panel.innerHTML = `
            <div class="rb-controles">
                <label for="rb-busqueda">🔎 Buscar reflexión
                    <input id="rb-busqueda" type="search"
                        placeholder="Ej. esperanza, Salmos, amor…"
                        autocomplete="off">
                </label>
                <label for="rb-categoria">🌿 Categoría
                    <select id="rb-categoria">
                        <option value="">Todas las categorías</option>
                        ${Object.entries(etiquetas).map(([valor, etiqueta]) =>
                            '<option value="' + valor + '">' + etiqueta + '</option>'
                        ).join("")}
                    </select>
                </label>
            </div>
            <div class="rb-acciones">
                <p id="rb-estado" class="rb-estado" role="status" aria-live="polite"></p>
                <button class="rb-limpiar" type="button">Limpiar filtros</button>
            </div>
        `;
        intro.appendChild(panel);

        const busqueda = panel.querySelector("#rb-busqueda");
        const categoria = panel.querySelector("#rb-categoria");
        const estado = panel.querySelector("#rb-estado");
        const datos = tarjetas.map(tarjeta => {
            const favorito = tarjeta.querySelector("[data-favorito]");
            const clave = favorito ? favorito.dataset.favorito : tarjeta.id;
            const temas = categorias[clave] || (tarjeta.dataset.categorias || '').split(',').map(t => t.trim()).filter(t => etiquetas[t]);
            const textos = Array.from(tarjeta.querySelectorAll(".contenido h2, .contenido h3, .contenido p"))
                .map(el => el.textContent).join(" ");
            return { tarjeta, temas, texto: normalizar(textos + " " + temas.map(t => etiquetas[t]).join(" ")) };
        });

        function actualizar() {
            const palabras = normalizar(busqueda.value).split(/\s+/).filter(Boolean);
            const tema = categoria.value;
            let visibles = 0;

            datos.forEach(({ tarjeta, temas, texto }) => {
                const coincide = (!tema || temas.includes(tema)) &&
                    palabras.every(palabra => texto.includes(palabra));
                // No cambia 'hidden' ni estilos de favoritas.js.
                tarjeta.classList.toggle("refugio-filtro-oculta", !coincide);
                if (coincide && !tarjeta.hidden &&
                    getComputedStyle(tarjeta).display !== "none") visibles++;
            });

            estado.textContent = visibles === 0
                ? "No encontramos reflexiones con estos filtros."
                : visibles + (visibles === 1 ? " reflexión" : " reflexiones");
        }

        busqueda.addEventListener("input", actualizar);
        categoria.addEventListener("change", actualizar);
        panel.querySelector(".rb-limpiar").addEventListener("click", () => {
            busqueda.value = "";
            categoria.value = "";
            actualizar();
        });

        // Recalcula el contador después de usar las funciones de favoritas existentes.
        vista.addEventListener("click", evento => {
            if (evento.target.closest(".filtro-boton, .boton-favorito")) {
                setTimeout(actualizar, 0);
            }
        });

        actualizar();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarBuscador, { once: true });
    } else {
        iniciarBuscador();
    }
})();
