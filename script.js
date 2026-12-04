const frases = [
    "Dios tiene un propósito para tu vida.",
    "Aunque hoy no entiendas el camino, Dios sigue guiando tus pasos.",
    "Jehová peleará por vosotros, y vosotros estaréis tranquilos. — Éxodo 14:14",
    "No temas, porque yo estoy contigo. — Isaías 41:10",
    "A veces, descansar también es avanzar.",
    "Cuando te falten las fuerzas, recuerda que no caminas solo."
];

let indice = 0;

function cambiarFrase() {
    indice = indice + 1;

    if (indice >= frases.length) {
        indice = 0;
    }

    document.getElementById("frase-alma").textContent = frases[indice];
}
const momentos = [
    {
        versiculo: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.",
        referencia: "Isaías 41:10",
        reflexion: "Aunque hoy sientas temor, recuerda que Dios no te abandona. Él camina contigo."
    },
    {
        versiculo: "Jehová peleará por vosotros, y vosotros estaréis tranquilos.",
        referencia: "Éxodo 14:14",
        reflexion: "No todas las batallas tienes que pelearlas tú. Aprende a descansar en Dios."
    },
    {
        versiculo: "Jehová es mi pastor; nada me faltará.",
        referencia: "Salmos 23:1",
        reflexion: "Dios conoce tus necesidades, incluso aquellas que todavía no puedes expresar."
    },
    {
        versiculo: "Con todo, yo me alegraré en Jehová, y me gozaré en el Dios de mi salvación.",
        referencia: "Habacuc 3:18",
        reflexion: "La verdadera fe permanece aun cuando las circunstancias no son favorables."
    },
    {
        versiculo: "Clama a mí, y yo te responderé.",
        referencia: "Jeremías 33:3",
        reflexion: "No necesitas palabras perfectas para orar. Dios escucha un corazón sincero."
    },
    {
        versiculo: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.",
        referencia: "Isaías 40:29",
        reflexion: "Cuando sientas que ya no puedes más, recuerda que Dios puede renovar tus fuerzas."
    },
    {
        versiculo: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.",
        referencia: "1 Pedro 5:7",
        reflexion: "Entrega a Dios aquello que pesa en tu corazón. Puedes descansar en sus manos."
    }
];

function mostrarMomentoDelDia() {
   const indiceDia = Number(
       document.getElementById("seleccionar-dia").value
   );

    const momento = momentos[indiceDia];

    document.getElementById("versiculo-dia")
        .textContent = momento.versiculo;

    document.getElementById("referencia-biblica")
        .textContent = momento.referencia;

    document.getElementById("reflexion-dia")
        .textContent = momento.reflexion;
}

document.getElementById("seleccionar-dia").value =
    new Date().getDay();

mostrarMomentoDelDia();