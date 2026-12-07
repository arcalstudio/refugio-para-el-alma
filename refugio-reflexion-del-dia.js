/* Refugio para el alma — Reflexión del día.
   Cargar después de refugio-reflexiones-completas.js.
   Reutiliza las imágenes, frases y lecturas existentes. */
(() => {
    "use strict";
    const ID = "refugio-reflexion-del-dia";
    const crear = (tag, clase, texto) => {
        const el = document.createElement(tag);
        if (clase) el.className = clase;
        if (texto) el.textContent = texto;
        return el;
    };
    const fechaLocal = (fecha = new Date()) => ({
        dia: Math.floor(Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) / 86400000),
        etiqueta: fecha.toLocaleDateString("es", {day: "numeric", month: "long", year: "numeric"})
    });

    function iniciar() {
        const inicio = document.getElementById("vista-inicio");
        const reflexiones = document.getElementById("vista-reflexiones");
        if (!inicio || !reflexiones || document.getElementById(ID)) return;
        const panel = crear("section", "rdd-panel");
        panel.id = ID;
        panel.setAttribute("aria-labelledby", "rdd-titulo");
        panel.hidden = true;
        let emblema = inicio.querySelector("#gorrion-emblema");

        if (emblema) {
            while (emblema.parentElement !== inicio) {
                emblema = emblema.parentElement;
            }
            emblema.insertAdjacentElement("afterend", panel);
        } else {
            inicio.append(panel);
        }

        const estilo = crear("style");
        estilo.textContent = `
            #${ID} { box-sizing:border-box; width:min(720px, calc(100% - 32px)); margin:2rem auto;
                padding:1.15rem; border:1px solid rgba(123,155,122,.55); border-radius:20px;
                text-align:center; color:inherit; background:rgba(123,155,122,.09); }
            #${ID}[hidden] { display:none !important; }
            #${ID} h2, #${ID} h3 { color:inherit; margin:.55rem 0; line-height:1.35; }
            #${ID} .rdd-fecha { font-size:.88rem; opacity:.85; margin:.3rem 0 1rem; }
            #${ID} .rdd-imagen { display:block; width:100%; height:auto; max-height:340px;
                object-fit:cover; border-radius:14px; margin:0 auto 1rem; }
            #${ID} .rdd-frase { line-height:1.65; }
            #${ID} .rdd-cita { font-weight:bold; color:inherit; }
            #${ID} .rdd-versiculo { font-style:italic; line-height:1.65; margin:.4rem 0; }
            #${ID} .rdd-biblia { padding:.8rem; border-radius:12px; margin:1rem 0;
                background:rgba(123,155,122,.14); }
            #${ID} .rdd-biblia small { font-size:.77rem; opacity:.8; }
            #${ID} .rdd-detalles { text-align:left; margin:.8rem 0 0; }
            #${ID} summary { cursor:pointer; text-align:center; border:1px solid #7b9b7a;
                border-radius:12px; padding:.8rem; font-weight:bold; }
            #${ID} summary:focus-visible { outline:2px solid #7b9b7a; outline-offset:3px; }
            #${ID} .rdd-lectura { text-align:left; padding: .6rem 0; }
            #${ID} .rdd-lectura section { margin:.9rem 0; padding:.7rem; }
            #${ID} .rdd-lectura h3, #${ID} .rdd-lectura p { text-align:left; }
            #${ID} .rdd-lectura p { line-height:1.65; margin:.35rem 0; }
            #${ID} .rdd-enlace { display:inline-block; margin:1rem auto .2rem; color:inherit; text-decoration:underline; }
        `;
        document.head.append(estilo);

        let ultima = "";
        function actualizar() {
            // No depende de la categoría elegida ni del filtro de favoritas.
            const tarjetas = Array.from(reflexiones.querySelectorAll("article.tarjeta"))
                .filter(t => t.querySelector(".rfc-cuerpo"));
            if (!tarjetas.length) return;
            const fecha = fechaLocal();
            const indice = ((fecha.dia % tarjetas.length) + tarjetas.length) % tarjetas.length;
            const tarjeta = tarjetas[indice];
            const contenido = tarjeta.querySelector(".contenido") || tarjeta;
            const titulo = contenido.querySelector("h2, h3")?.textContent.trim() || "Un mensaje de esperanza";
            const lectura = tarjeta.querySelector(".rfc-cuerpo");
            const versiculo = lectura.querySelector(".rfc-versiculo");
            const firma = fecha.dia + "|" + tarjetas.length + "|" + titulo + "|" + lectura.textContent;
            if (firma === ultima) return;
            ultima = firma;
            panel.replaceChildren();

            const encabezado = crear("h2", "", "🌿 Reflexión del día");
            encabezado.id = "rdd-titulo";
            panel.append(encabezado, crear("p", "rdd-fecha", fecha.etiqueta));
            const imagen = tarjeta.querySelector("img");
            const fuente = imagen?.currentSrc || imagen?.getAttribute("src") || imagen?.getAttribute("data-src");
            if (fuente) {
                const foto = crear("img", "rdd-imagen");
                foto.src = fuente;
                foto.alt = imagen.alt || titulo;
                foto.loading = "lazy";
                foto.decoding = "async";
                panel.append(foto);
            }
            panel.append(crear("h3", "", titulo));
            const frase = Array.from(contenido.querySelectorAll("p"))
                .find(p => !p.closest(".rfc-lectura"));
            if (frase) panel.append(crear("p", "rdd-frase", frase.textContent.trim()));

            if (versiculo) {
                const biblia = crear("div", "rdd-biblia");
                biblia.append(crear("div", "rdd-cita", versiculo.querySelector("h3")?.textContent.trim()),
                    crear("p", "rdd-versiculo", versiculo.querySelector("p")?.textContent.trim()));
                const nota = versiculo.querySelector("small");
                if (nota) biblia.append(crear("small", "", nota.textContent));
                panel.append(biblia);
            }
            const detalles = crear("details", "rdd-detalles");
            const resumen = crear("summary", "", "📖 Leer reflexión completa");
            const texto = crear("div", "rdd-lectura");
            for (const seccion of lectura.children) {
                if (!seccion.classList.contains("rfc-versiculo")) {
                    const copia = seccion.cloneNode(true);
                    copia.removeAttribute("id");
                    copia.querySelectorAll("[id]").forEach(n => n.removeAttribute("id"));
                    texto.append(copia);
                }
            }
            detalles.append(resumen, texto);
            detalles.addEventListener("toggle", () => {
                resumen.textContent = detalles.open ? "Cerrar reflexión" : "📖 Leer reflexión completa";
            });
            const enlace = crear("a", "rdd-enlace", "Ver todas las reflexiones →");
            enlace.href = "#reflexiones";
            panel.append(detalles, enlace);
            panel.hidden = false;
        }

        actualizar();
        const observador = new MutationObserver(actualizar);
        observador.observe(reflexiones, {childList:true, subtree:true});
        window.addEventListener("focus", actualizar);
        document.addEventListener("visibilitychange", () => {
            if (!document.hidden) actualizar();
        });
        // Cambia también si la página permanece abierta hasta el siguiente día.
        setInterval(actualizar, 60000);
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar, {once:true});
    } else iniciar();
})();
