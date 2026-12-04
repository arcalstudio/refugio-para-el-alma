
// REFUGIO PARA EL ALMA
// Versículos, reflexiones y oraciones

const mensajesEmocionales = {

    triste: {
        titulo: "Cuando la tristeza llega",
        versiculo: "Cercano está Jehová a los quebrantados de corazón.",
        referencia: "Salmo 34:18",
        reflexion: "Aunque hoy las lágrimas no te permitan encontrar las palabras, Dios conoce lo que guarda tu corazón. No tienes que ocultar tu tristeza delante de Él.",
        oracion: "Señor, abraza mi corazón en este momento de tristeza. Renueva mi esperanza y ayúdame a encontrar paz en tu presencia. Amén."
    },

    cansado: {
        titulo: "Fuerzas para continuar",
        versiculo: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.",
        referencia: "Isaías 40:29",
        reflexion: "No todos los días tenemos las mismas fuerzas. Descansar también es necesario. Permítete recuperar el aliento y confiar en Dios.",
        oracion: "Señor, hoy me siento cansado. Renueva mis fuerzas y dame serenidad para continuar mi camino. Amén."
    },

    preocupado: {
        titulo: "Descansa en sus manos",
        versiculo: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.",
        referencia: "1 Pedro 5:7",
        reflexion: "No necesitas resolverlo todo hoy. Entrega tus preocupaciones a Dios y avanza un día a la vez.",
        oracion: "Padre, pongo en tus manos aquello que no puedo controlar. Dame sabiduría, tranquilidad y confianza en ti. Amén."
    },

    agradecido: {
        titulo: "Un corazón agradecido",
        versiculo: "Alabad a Jehová, porque él es bueno; porque para siempre es su misericordia.",
        referencia: "Salmo 136:1",
        reflexion: "Cada nuevo día nos ofrece motivos para agradecer. A veces las bendiciones más hermosas se encuentran en las cosas sencillas.",
        oracion: "Gracias, Señor, por la vida, por el alimento y por cada oportunidad de comenzar nuevamente. Amén."
    },

    solo: {
        titulo: "Dios permanece contigo",
        versiculo: "No temas, porque yo estoy contigo.",
        referencia: "Isaías 41:10",
        reflexion: "Hay momentos en los que deseamos un abrazo o una palabra de cariño. Recuerda que puedes buscar compañía, compartir lo que sientes y encontrar consuelo en Dios.",
        oracion: "Señor, tú conoces mi soledad y los deseos de mi corazón. Acompáñame y ayúdame a encontrar personas con quienes compartir mi camino. Amén."
    },

    esperanzado: {
        titulo: "Un nuevo amanecer",
        versiculo: "Pero los que esperan a Jehová tendrán nuevas fuerzas.",
        referencia: "Isaías 40:31",
        reflexion: "Tu historia todavía tiene páginas por escribir. Sigue caminando con fe, incluso cuando no puedas ver todo el camino.",
        oracion: "Señor, gracias por la esperanza que nace en mi corazón. Guía mis pasos y ayúdame a confiar en lo que está por venir. Amén."
    }

};


// FUNCIONAMIENTO DE LOS BOTONES

const botonesEmocionales = document.querySelectorAll(
    ".emociones button"
);

botonesEmocionales.forEach(boton => {

    boton.setAttribute("aria-pressed", "false");

    boton.addEventListener("click", () => {

        const emocion = boton.dataset.emocion;
        const mensaje = mensajesEmocionales[emocion];

        if (!mensaje) return;

        document.getElementById("titulo-emocion")
            .textContent = mensaje.titulo;

        document.getElementById("versiculo-emocion")
            .textContent = "«" + mensaje.versiculo + "»";

        document.getElementById("referencia-emocion")
            .textContent = mensaje.referencia;

        document.getElementById("reflexion-emocion")
            .textContent = mensaje.reflexion;

        document.getElementById("oracion-emocion")
            .textContent = mensaje.oracion;


const panel = document.getElementById("mensaje-emocional");

panel.hidden = false;

panel.classList.remove("aparecer");

void panel.offsetWidth;

panel.classList.add("aparecer");


        botonesEmocionales.forEach(b => {
            b.classList.remove("activo");
            b.setAttribute("aria-pressed", "false");
        });

        boton.classList.add("activo");
        boton.setAttribute("aria-pressed", "true");

    });

});


// Mostrar la bendición al presionar Amén

const botonAmen = document.getElementById("boton-amen");
const bendicionFinal = document.getElementById("bendicion-final");

botonAmen.addEventListener("click", () => {

    bendicionFinal.hidden = true;

    void bendicionFinal.offsetWidth;

    bendicionFinal.hidden = false;

});

// Ocultar la bendición al cambiar de emoción

botonesEmocionales.forEach(boton => {
    boton.addEventListener("click", () => {
        bendicionFinal.hidden = true;
    });
});
