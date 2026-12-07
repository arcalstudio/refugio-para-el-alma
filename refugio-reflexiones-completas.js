/* Refugio para el alma — Lecturas completas.
   Incluye 14 reflexiones. Cargar después de favoritas.js y reflexiones.js,
   y antes de refugio-buscador.js. No modifica imágenes ni favoritos. */
(() => {
    "use strict";
    const lecturas = {
        "renacimiento": {
            titulo: "Renacimiento", cita: "Isaías 43:19",
            versiculo: "Dios anuncia que hará algo nuevo y abrirá caminos incluso en el desierto.",
            reflexion: "No todo lo que se rompe está destinado a perderse. Aun cuando una etapa termine y queden heridas, Dios puede acompañarnos hacia un comienzo distinto. No necesitas tener resuelta toda tu vida para dar hoy un pequeño paso de fe.",
            historia: "Una semilla pasa un tiempo bajo tierra, rodeada de oscuridad. Allí comienza a echar raíces antes de que alguien pueda ver su primer brote. A veces también nuestro crecimiento ocurre sin que nadie lo vea.",
            aliento: "No confundas una temporada difícil con el final de tu historia. Todavía hay esperanza."
        },
        "restauracion": {
            titulo: "Restauración", cita: "Salmos 147:3",
            versiculo: "Dios sana a quienes tienen el corazón quebrantado y venda sus heridas.",
            reflexion: "Restaurar no siempre significa volver a ser como antes. A veces significa aprender a vivir con más sabiduría, paciencia y ternura después del dolor. No te avergüences de necesitar tiempo ni de pedir ayuda; las heridas merecen cuidado.",
            historia: "Un artesano recoge los fragmentos de una vasija rota y los une con paciencia. Las marcas de la reparación quedan visibles, pero la vasija vuelve a tener un propósito. Así también podemos reconstruirnos sin negar nuestra historia.",
            aliento: "Tus heridas no disminuyen tu valor. Mereces sanar con paciencia y esperanza."
        },
        "fuerza-para-seguir": {
            titulo: "Fuerza para seguir", cita: "Isaías 40:29",
            versiculo: "Dios da fuerzas al cansado y vigor a quien ya no tiene energías.",
            reflexion: "No tienes que demostrar fortaleza escondiendo tu cansancio. Descansar, reconocer tus límites y buscar apoyo también son formas de sabiduría. Cuando no puedas avanzar como antes, permite que Dios te sostenga en los pasos pequeños.",
            historia: "Un caminante se detiene junto a un árbol, bebe agua y recupera el aliento. No ha renunciado al destino; simplemente está reuniendo fuerzas para continuar.",
            aliento: "Descansar no es rendirse. Aun un paso pequeño sigue siendo un paso hacia adelante."
        },
        "donde-nadie-ha-pisado": {
            titulo: "Donde nadie ha pisado", cita: "Lucas 1:37",
            versiculo: "Nada es imposible para Dios.",
            reflexion: "No limites el poder de Dios a lo que tus ojos pueden ver. Donde encontramos obstáculos, Él puede abrir caminos. Continúa caminando con fe y humildad, confiando en su voluntad, aunque todavía no conozcas el destino.",
            historia: "Un viajero llega frente a un sendero cubierto de niebla. No puede ver toda la montaña, pero avanza con prudencia hasta encontrar la siguiente señal. Cada paso le permite descubrir una parte del camino.",
            aliento: "Que nuestra fe sea siempre más grande que nuestros temores."
        },
        "palabras-tienen-poder": {
            titulo: "Acostúmbrate a declarar cosas buenas", cita: "Proverbios 18:21–22",
            versiculo: "Nuestras palabras tienen poder para dar vida o causar daño; encontrar una esposa es una bendición.",
            reflexion: "Encontrar a alguien con quien compartir la vida es una bendición y una responsabilidad. Aprendamos a cuidar con nuestras palabras, fortalecer con nuestros actos y amar con paciencia. Que nunca sean nuestras propias palabras las que marchiten aquello que un día pedimos a Dios en oración.",
            historia: "Dos personas cuidan un jardín. Cada palabra amable es como un poco de agua, y cada disculpa sincera ayuda a retirar las piedras que dificultan el crecimiento. Con el tiempo, ambos disfrutan de la sombra que cultivaron juntos.",
            aliento: "Que nuestro amor sea un refugio y nunca una razón para que alguien pierda su paz."
        },
        "vas-a-vencer": {
            titulo: "Vas a vencer", cita: "Santiago 1:2–4",
            versiculo: "Las pruebas de la fe desarrollan perseverancia, y la perseverancia contribuye a nuestra madurez.",
            reflexion: "No todos los días difíciles significan que estamos retrocediendo. Algunas temporadas nos enseñan paciencia y perseverancia. Dios puede utilizar incluso circunstancias difíciles para formar en nosotros un carácter más fuerte y humilde.",
            historia: "Un árbol joven se inclina con el viento. Sus raíces crecen profundamente con el tiempo, y aunque algunas ramas se quiebran, puede seguir creciendo. La fortaleza también se desarrolla poco a poco.",
            aliento: "No desprecies el proceso: cada día que perseveras puede enseñarte algo para el camino."
        },
        "la-fe": {
            titulo: "La fe no empieza", cita: "Hebreos 11:1",
            versiculo: "La fe es la certeza de lo que se espera y la convicción respecto de lo que no se ve.",
            reflexion: "Tener fe no significa conocer de antemano lo que sucederá, sino confiar en Dios aun cuando no comprendamos sus planes. Aprende a descansar en Él y a caminar en medio de la incertidumbre.",
            historia: "Un pescador sale al amanecer y la neblina oculta la otra orilla. No necesita verla para reconocer la dirección; avanza con cuidado, conociendo la brújula que lo orienta.",
            aliento: "La fe no necesita ver el camino completo para dar el siguiente paso."
        },
        "ensenanzas-de-dios": {
            titulo: "Guarda en tu corazón", cita: "Proverbios 7:1",
            versiculo: "Guarda mis palabras y atesora mis mandamientos.",
            reflexion: "No basta con escuchar la palabra de Dios; necesitamos permitir que guíe nuestras decisiones y nuestra manera de vivir. Cuando las emociones nos confundan, lo que hemos aprendido puede ayudarnos a encontrar el camino correcto.",
            historia: "Una familia guarda una lámpara y aceite durante los días de sol. Cuando por la noche se va la luz, encuentra lo necesario para iluminar la casa. Lo que cuidamos en tiempos tranquilos nos ayuda en los difíciles.",
            aliento: "Atesora la palabra de Dios en los días de calma, para que sea tu refugio en los días de tormenta."
        },
        "pan-en-paz": {
            titulo: "Un pan que se come en paz", cita: "Proverbios 17:1",
            versiculo: "Es mejor un bocado sencillo acompañado de paz que una casa llena de provisiones y contiendas.",
            reflexion: "La verdadera riqueza de un hogar no se mide solo por lo que posee, sino también por la paz y el amor que habitan en él. Valoremos compartir el pan, conversar con cariño, reír juntos y descansar con el corazón tranquilo.",
            historia: "En una mesa pequeña, dos personas comparten un pan y una taza caliente. No tienen un banquete, pero se escuchan y se sienten respetadas. La sencillez de esa noche se convierte en un recuerdo valioso.",
            aliento: "Que nunca, por buscar una vida llena de comodidades, terminemos perdiendo la bendición de vivir en paz."
        },
        "alguien-ora-por-ti": {
            titulo: "No es suerte", cita: "Santiago 5:16",
            versiculo: "Confiesen sus faltas y oren unos por otros; la oración sincera tiene gran poder.",
            reflexion: "Hay momentos en los que nuestras manos no pueden hacer nada, pero nuestro corazón todavía puede orar. Aunque estés lejos de las personas que amas, puedes recordarlas delante de Dios, pedir por sus necesidades y acompañarlas con cariño.",
            historia: "Una madre se despierta temprano y ora por su hijo que vive lejos. Él no sabe lo que sucede en aquella habitación, pero esa pequeña costumbre expresa un amor que la distancia no ha podido apagar.",
            aliento: "Cuando no puedas abrazar a alguien con tus brazos, abrázalo con tus oraciones."
        },
        "dios-es-tu-socio": {
            titulo: "Si Dios es tu socio", cita: "Romanos 8:31",
            versiculo: "Si Dios está a nuestro favor, ¿quién podrá estar contra nosotros?",
            reflexion: "La presencia de Dios no significa ausencia de dificultades ni que todos nuestros planes saldrán como esperamos. Significa que podemos avanzar con confianza en su amor, buscando su voluntad y haciendo nuestra parte con humildad.",
            historia: "Un constructor dibuja los planos de una casa y comienza por los cimientos. No se levanta todo en un día, pero cada trabajo bien hecho da firmeza a lo que vendrá después.",
            aliento: "Haz planes con esperanza, trabaja con humildad y recuerda en quién has puesto tu confianza."
        },
        "dios-es-suficiente": {
            titulo: "Muchas veces estaréis solo tú y Dios", cita: "Salmos 23:4",
            versiculo: "Aunque atraviese un valle oscuro, no temeré, porque tú estás conmigo y me das aliento.",
            reflexion: "David no dijo que nunca atravesaría un valle oscuro, sino que Dios estaría con él. Su presencia no siempre cambia inmediatamente nuestras circunstancias, pero puede sostenernos mientras las atravesamos. También podemos recibir el apoyo de quienes nos quieren.",
            historia: "Un pastor acompaña a sus ovejas por un valle al caer la tarde. La oscuridad dificulta el camino, pero su presencia les ofrece orientación y cuidado hasta encontrar un lugar seguro.",
            aliento: "La oscuridad del valle no significa que Dios haya dejado de caminar a tu lado."
        },
        "cuida-tus-tesoros": {
            titulo: "No pierdas tu nobleza", cita: "Mateo 7:6",
            versiculo: "Jesús emplea la imagen de las perlas para enseñar a reconocer el valor de lo que compartimos.",
            reflexion: "Ser bondadoso no significa permitir que otros abusen de nuestra bondad. Podemos amar, perdonar y respetar a los demás mientras establecemos límites. Proteger lo que Dios nos ha confiado puede ser una expresión de prudencia.",
            historia: "Una persona encuentra una perla y la guarda en un lugar seguro. No lo hace porque desprecie a los demás, sino porque reconoce el valor de lo que tiene y aprende a cuidarlo.",
            aliento: "Que tu corazón nunca pierda su nobleza, pero tampoco la sabiduría de cuidar sus tesoros."
        },
        "gratitud-a-dios": {
            titulo: "No celebres entre fiestas y borracheras", cita: "Deuteronomio 8:11–14",
            versiculo: "Cuando tengas abundancia, cuida que tu corazón no se enorgullezca ni olvide a Dios.",
            reflexion: "No olvidemos los días en los que clamamos a Dios por una oportunidad. Cuando llegue una bendición, celebremos con gratitud, humildad y sabiduría. Que nuestras alegrías no nos alejen de quienes nos sostuvieron durante el proceso.",
            historia: "Un agricultor recuerda la temporada en que apenas tenía semillas. Cuando llega la cosecha, comparte parte de sus frutos y da gracias por lo que recibió, sin olvidar el esfuerzo y la ayuda que lo acompañaron.",
            aliento: "Que tu gratitud en los días de abundancia sea tan grande como tu fe en los días de necesidad."
        }
    };

    const normalizar = texto => String(texto || "").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

    function crear(tag, clase, texto) {
        const el = document.createElement(tag);
        if (clase) el.className = clase;
        if (texto) el.textContent = texto;
        return el;
    }

    function insertar(tarjeta) {
        if (tarjeta.querySelector(".rfc-lectura")) return;
        const contenido = tarjeta.querySelector(".contenido") || tarjeta;
        const favorito = tarjeta.querySelector("[data-favorito]");
        const clave = favorito ? favorito.dataset.favorito : tarjeta.id;
        const titulo = normalizar(tarjeta.querySelector("h2, h3")?.textContent);
        const lectura = lecturas[clave] || Object.values(lecturas).find(item =>
            titulo && titulo.startsWith(normalizar(item.titulo)));
        if (!lectura) return;

        const detalles = crear("details", "rfc-lectura");
        const resumen = crear("summary", "rfc-resumen", "📖 Leer reflexión completa");
        detalles.append(resumen);

        const cuerpo = crear("div", "rfc-cuerpo");
        const versiculo = crear("section", "rfc-versiculo");
        versiculo.append(crear("h3", "", "📖 " + lectura.cita),
            crear("p", "rfc-texto-biblico", lectura.versiculo),
            crear("small", "rfc-nota", "Pasaje expresado en palabras sencillas."));
        cuerpo.append(versiculo);

        [["🕊️ Reflexión", lectura.reflexion], ["🌱 Una pequeña ilustración", lectura.historia]]
            .forEach(([encabezado, texto]) => {
                const seccion = crear("section", "rfc-seccion");
                seccion.append(crear("h3", "", encabezado), crear("p", "", texto));
                cuerpo.append(seccion);
            });

        const aliento = crear("section", "rfc-aliento");
        aliento.append(crear("h3", "", "♡ Una palabra de aliento"), crear("p", "", lectura.aliento));
        cuerpo.append(aliento);
        detalles.append(cuerpo);
        contenido.append(detalles);
        detalles.addEventListener("toggle", () => {
            resumen.textContent = detalles.open ? "Cerrar reflexión" : "📖 Leer reflexión completa";
        });
    }

    function iniciar() {
        const vista = document.getElementById("vista-reflexiones");
        if (!vista) return;
        if (!document.querySelector("#rfc-estilos")) {
            const estilo = crear("style");
            estilo.id = "rfc-estilos";
            estilo.textContent = `
                .rfc-lectura { margin-top: 1rem; text-align: left; width: 100%; box-sizing: border-box; }
                .rfc-resumen { cursor: pointer; padding: .8rem 1rem; border: 1px solid #7b9b7a; border-radius: .8rem; font-weight: 600; line-height: 1.4; }
                .rfc-resumen:focus-visible { outline: 2px solid #7b9b7a; outline-offset: 3px; }
                .rfc-lectura[open] .rfc-resumen { border-radius: .8rem .8rem 0 0; }
                .rfc-cuerpo { padding: 1rem; border: 1px solid rgba(123,155,122,.55); border-top: 0; border-radius: 0 0 .8rem .8rem; overflow-wrap: anywhere; }
                .rfc-cuerpo section { margin: 0 0 1.1rem; padding: 0; }
                .rfc-cuerpo h3 { text-align: left; font-size: 1.05rem; line-height: 1.4; margin: 0 0 .5rem; color: inherit; }
                .rfc-cuerpo p { text-align: left; font-size: .96rem; line-height: 1.7; margin: 0; color: inherit; }
                .rfc-cuerpo .rfc-versiculo, .rfc-cuerpo .rfc-aliento { padding: .9rem; border-radius: .6rem; background: rgba(123,155,122,.13); }
                .rfc-texto-biblico, .rfc-aliento p { font-style: italic; }
                .rfc-nota { display: block; margin-top: .45rem; font-size: .78rem; opacity: .8; }
                .rfc-cuerpo .rfc-aliento { margin-bottom: 0; border-left: 3px solid #7b9b7a; }
            `;
            document.head.append(estilo);
        }
        const actualizar = () => vista.querySelectorAll("article.tarjeta").forEach(insertar);
        actualizar();
        // Admite nuevas tarjetas insertadas por los scripts existentes.
        const observador = new MutationObserver(registros => {
            if (registros.some(r => Array.from(r.addedNodes).some(n =>
                n.nodeType === 1 && (n.matches("article.tarjeta") || n.querySelector("article.tarjeta"))))) actualizar();
        });
        observador.observe(vista, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar, { once: true });
    } else {
        iniciar();
    }
})();
