/* Refugio para el alma — Promesas de Dios.
   Requiere <section id="vista-promesas" class="vista-refugio" hidden></section>.
   Cargar después de reflexiones.js. No modifica la navegación existente. */
(() => {
    "use strict";
    const temas = [
        {
            titulo: "Cuando tengas miedo", icono: "🕊️", imagen: "donde-nadie-ha-pisado",
            pasajes: [
                ["Isaías 41:10", "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia."],
                ["Salmos 56:3", "En el día que temo, yo en ti confío."],
                ["Josué 1:9", "Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres."]
            ],
            mensaje: "No tienes que fingir que no sientes miedo. Puedes reconocerlo, buscar apoyo y dar un paso a la vez, confiando en la presencia de Dios."
        },
        {
            titulo: "Cuando necesites paz", icono: "🌿", imagen: "pan-en-paz",
            pasajes: [
                ["Juan 14:27", "La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo."],
                ["Filipenses 4:6–7", "Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias. Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús."],
                ["Salmos 4:8", "En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado."]
            ],
            mensaje: "No necesitas resolverlo todo hoy. Permítete un momento de silencio, oración y descanso. Que tu corazón encuentre serenidad en medio de las preocupaciones."
        },
        {
            titulo: "Cuando te falten fuerzas", icono: "🌱", imagen: "fuerza-para-seguir",
            pasajes: [
                ["Isaías 40:29", "El da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas."],
                ["Salmos 46:1", "DIOS es nuestro amparo y fortaleza, Nuestro pronto auxilio en las tribulaciones."],
                ["Mateo 11:28", "Venid á mí todos los que estáis trabajados y cargados, que yo os haré descansar."]
            ],
            mensaje: "Descansar también es parte del camino. No te exijas avanzar al mismo ritmo todos los días. Dios conoce tu cansancio; recibe con humildad el descanso y la ayuda que necesitas."
        },
        {
            titulo: "Cuando te sientas solo", icono: "🤍", imagen: "dios-es-suficiente",
            pasajes: [
                ["Salmos 23:4", "Aunque ande en valle de sombra de muerte, No temeré mal alguno; porque tú estarás conmigo: Tu vara y tu cayado me infundirán aliento."],
                ["Hebreos 13:5", "Sean las costumbres vuestras sin avaricia; contentos de lo presente; porque él dijo: No te desampararé, ni te dejaré."],
                ["Salmos 34:18", "Cercano está Jehová á los quebrantados de corazón; Y salvará á los contritos de espíritu."]
            ],
            mensaje: "La soledad no define tu valor. Llévale a Dios lo que sientes y permite que las personas de confianza también te acompañen. Tu dolor merece ser escuchado."
        }
    ];

    const crear = (tag, clase, texto) => {
        const el = document.createElement(tag);
        if (clase) el.className = clase;
        if (texto) el.textContent = texto;
        return el;
    };
    function iniciar() {
        const vista = document.getElementById("vista-promesas");
        if (!vista || vista.querySelector(".pd-contenido")) return;
        const estilo = crear("style");
        estilo.id = "pd-estilos";
        estilo.textContent = `
            #vista-promesas .pd-contenido { box-sizing:border-box; max-width:1000px; margin:0 auto;
                padding:1.5rem 1rem 2.5rem; color:inherit; }
            #vista-promesas .pd-intro { text-align:center; margin:0 auto 1.6rem; max-width:620px; }
            #vista-promesas .pd-intro p { line-height:1.6; }
            #vista-promesas .pd-cuadricula { display:grid; grid-template-columns:repeat(2,minmax(0,1fr));
                gap:1.15rem; align-items:start; }
            #vista-promesas .pd-tarjeta { border:1px solid rgba(123,155,122,.5); border-radius:18px;
                overflow:hidden; background:rgba(123,155,122,.09); color:inherit; }
            #vista-promesas .pd-foto { width:100%; display:block; aspect-ratio:16/9; object-fit:cover; }
            #vista-promesas .pd-cuerpo { padding:1rem; text-align:center; }
            #vista-promesas h2, #vista-promesas h3 { color:inherit; line-height:1.35; margin:.5rem 0; }
            #vista-promesas .pd-cita { font-size:.9rem; font-weight:bold; opacity:.9; }
            #vista-promesas summary { cursor:pointer; padding:.75rem .4rem; border:1px solid #829782;
                border-radius:10px; font-weight:bold; margin-top:.8rem; }
            #vista-promesas summary:focus-visible { outline:2px solid #7b9b7a; outline-offset:3px; }
            #vista-promesas .pd-lectura { text-align:left; }
            #vista-promesas .pd-pasaje { margin:1rem 0; padding:.8rem; border-radius:10px;
                background:rgba(123,155,122,.12); }
            #vista-promesas .pd-pasaje p, #vista-promesas .pd-mensaje p { line-height:1.65; margin:.45rem 0 0; }
            #vista-promesas .pd-mensaje { border-left:3px solid #7b9b7a; padding:.4rem .8rem; }
            #vista-promesas .pd-nota { display:block; text-align:center; font-size:.8rem; opacity:.8; margin-top:1.4rem; }
            @media(max-width:600px) { #vista-promesas .pd-cuadricula { grid-template-columns:1fr; } }
        `;
        if (!document.getElementById(estilo.id)) document.head.append(estilo);

        const contenido = crear("div", "pd-contenido");
        const intro = crear("div", "pd-intro");
        intro.append(crear("h2", "", "🕊️ Promesas de Dios"),
            crear("p", "", "Encuentra una palabra de esperanza para lo que vive tu corazón hoy."));
        const cuadricula = crear("div", "pd-cuadricula");
        for (const tema of temas) {
            const tarjeta = crear("article", "pd-tarjeta");
            const fotoOriginal = document.querySelector('#vista-reflexiones [data-favorito="' + tema.imagen + '"]')
                ?.closest("article")?.querySelector("img");
            const fuente = fotoOriginal?.currentSrc || fotoOriginal?.getAttribute("src") || fotoOriginal?.getAttribute("data-src");
            if (fuente) {
                const foto = crear("img", "pd-foto");
                foto.src = fuente;
                foto.alt = fotoOriginal.alt || tema.titulo;
                foto.loading = "lazy";
                tarjeta.append(foto);
            }
            const cuerpo = crear("div", "pd-cuerpo");
            cuerpo.append(crear("h3", "", tema.icono + " " + tema.titulo),
                crear("p", "pd-cita", tema.pasajes[0][0]));
            const detalles = crear("details", "pd-detalles");
            const resumen = crear("summary", "", "📖 Leer promesas");
            const lectura = crear("div", "pd-lectura");
            for (const [cita, texto] of tema.pasajes) {
                const pasaje = crear("div", "pd-pasaje");
                pasaje.append(crear("strong", "", cita), crear("p", "", texto));
                lectura.append(pasaje);
            }
            const mensaje = crear("div", "pd-mensaje");
            mensaje.append(crear("strong", "", "♡ Una palabra de aliento"), crear("p", "", tema.mensaje));
            lectura.append(mensaje);
            detalles.append(resumen, lectura);
            detalles.addEventListener("toggle", () => {
                resumen.textContent = detalles.open ? "Cerrar promesas" : "📖 Leer promesas";
            });
            cuerpo.append(detalles);
            tarjeta.append(cuerpo);
            cuadricula.append(tarjeta);
        }
        contenido.append(intro, cuadricula, crear("small", "pd-nota", "Texto bíblico: Reina-Valera 1909 (dominio público)."));
        vista.append(contenido);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, {once:true});
    else iniciar();
})();
