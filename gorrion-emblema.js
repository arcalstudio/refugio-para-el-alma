
// El gorrión llega y descansa en su rama

const aveEmblema = document.getElementById("gorrion-emblema");

const avePosada = new Image();
avePosada.src = "imagenes/gorrion-posado.png";

aveEmblema.addEventListener("animationend", evento => {

    if (evento.animationName === "llegadaGorrion") {

        aveEmblema.src = avePosada.src;

    }

});
