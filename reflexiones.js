(() => {
    const originales = [
        {
            titulo: "Dios no se ha olvidado de ti",
            versiculo: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.",
            referencia: "Isaías 40:29",
            texto: "Aunque hoy tus fuerzas sean pequeñas, recuerda que Dios sigue contigo. Descansa en sus promesas y confía en que todavía hay esperanza."
        },
        {
            titulo: "No tengas miedo",
            versiculo: "No temas, porque yo estoy contigo.",
            referencia: "Isaías 41:10",
            texto: "No necesitas tener todas las respuestas. Camina con fe, porque incluso en medio de la incertidumbre Dios te acompaña."
        },
        {
            titulo: "Un refugio para tu corazón",
            versiculo: "Jehová es mi pastor; nada me faltará.",
            referencia: "Salmos 23:1",
            texto: "Cuando el ruido del mundo te abrume, encuentra un momento de silencio para descansar en la presencia de Dios."
        },
        {
            titulo: "Dios pelea por ti",
            versiculo: "Jehová peleará por vosotros, y vosotros estaréis quedos.",
            referencia: "Éxodo 14:14",
            texto: "No todas las batallas dependen de tus fuerzas. También hay momentos para descansar, confiar y dejar que Dios obre."
        },
        {
            titulo: "Nada es imposible",
            versiculo: "¿Habrá algo que sea difícil para mí?",
            referencia: "Jeremías 32:27",
            texto: "Lo que hoy parece imposible no tiene por qué ser el final de tu historia. Conserva la esperanza."
        },
        {
            titulo: "Aun en medio de la tormenta",
            versiculo: "Con todo, yo me alegraré en Jehová.",
            referencia: "Habacuc 3:18",
            texto: "La fe no significa que nunca tendremos días difíciles, sino que podemos encontrar esperanza aun en medio de ellos."
        },
        {
            titulo: "Dios escucha tu oración",
            versiculo: "Clama a mí, y te responderé.",
            referencia: "Jeremías 33:3",
            texto: "Habla con Dios desde lo más profundo de tu corazón. No necesitas palabras perfectas, solamente sinceridad."
        }
    ];

    const diciembre = [
        { titulo: "Un pequeño rayo de luz", versiculo: "Jehová es mi luz y mi salvación", referencia: "Salmos 27:1", texto: "A veces Dios permite que atravesemos días nublados para que aprendamos a reconocer la belleza de un pequeño rayo de luz." },
        { titulo: "El valor de nuestras bendiciones", versiculo: "Dad gracias en todo", referencia: "1 Tesalonicenses 5:18", texto: "Lo que algunos no valoran, otros mueren por tenerlo. Aquello que hoy te parece insignificante puede ser lo que alguien más le pide a Dios cada noche entre lágrimas. Aprende a valorar lo que tienes, a cuidar a quienes te aman y a agradecer las pequeñas bendiciones de cada día. Que nunca tengamos que experimentar la ausencia para comprender el valor de una presencia." },
        { titulo: "Cuando el alma se cansa", versiculo: "Jehová peleará por vosotros", referencia: "Éxodo 14:14", texto: "Dejaré que el tiempo lo resuelva todo; yo ya me cansé. No todas las batallas necesitan de nuestra fuerza. Hay momentos en los que debemos dejar de insistir, descansar el corazón y confiar en Dios. Descansar no significa rendirse. A veces, significa reconocer que hemos hecho cuanto estaba en nuestras manos. Que la incertidumbre del mañana no nos robe la paz de esta noche." },
        { titulo: "La belleza del alma", versiculo: "Cercano está Jehová a los quebrantados de corazón", referencia: "Salmos 34:18", texto: "Hay personas tristes con el alma más bonita que cualquiera." },
        { titulo: "Finalmente", versiculo: "Con todo, yo me alegraré en Jehová", referencia: "Habacuc 3:18", texto: "Un día la palabra ‘pronto’ será reemplazada por ‘finalmente’." },
        { titulo: "Amar también es mejorar", versiculo: "El amor es sufrido, es benigno", referencia: "1 Corintios 13:4", texto: "Alguien que de verdad te ama, va a preferir mil veces mejorar antes que perderte." }
    ];
    function mostrarReflexion() {
        const hoy = new Date();
        const especial = hoy.getMonth() === 11;
        const dia = Math.floor(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) / 86400000);
        const lista = especial ? [...diciembre, ...originales] : originales;
        const r = lista[(especial ? hoy.getDate() - 1 : dia) % lista.length];
        document.querySelector('.etiqueta-reflexion').textContent = especial ? '🌿 Diciembre · Reflexión del día' : '🌿 Reflexión del día';
        for (const [id, campo] of Object.entries({ 'titulo-reflexion': 'titulo', 'versiculo-reflexion': 'versiculo', 'referencia-reflexion': 'referencia', 'texto-reflexion': 'texto' })) {
            document.getElementById(id).textContent = r[campo];
        }
    }
    mostrarReflexion();
    setInterval(mostrarReflexion, 60000);
})();
