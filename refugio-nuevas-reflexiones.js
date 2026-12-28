/* Refugio para el alma - 8 de diciembre de 2026.
   Cargar ANTES de favoritas.js, reflexiones.js, refugio-reflexiones-completas.js,
   refugio-reflexion-del-dia.js y refugio-buscador.js. Conserva tarjetas existentes. */
(() => {
  "use strict";
  const script = document.currentScript;
  const base = script && script.src ? new URL(".", script.src) : new URL(".", document.baseURI);
  const reflexiones = [

  {
    "id": "detras-de-cada-persona",
    "titulo": "Detrás de cada persona",
    "cita": "Proverbios 16:8",
    "versiculo": "«Mejor es lo poco con justicia que la muchedumbre de frutos sin derecho».",
    "frase": "No necesitamos conocer todas las batallas de una persona para tratarla con humanidad.",
    "temas": [
      "amor",
      "justicia"
    ],
    "reflexion": "Vemos al trabajador, pero desconocemos su cansancio. Vemos al extranjero, pero ignoramos todo lo que tuvo que dejar atrás. Vemos a quien necesita ayuda, pero desconocemos cuántas veces intentó salir adelante por sí mismo.\n\nDetrás de cada persona hay sacrificios silenciosos, lágrimas que nadie ha visto y batallas que pocos conocen.\n\nY aun así, hay quienes encuentran en la necesidad ajena una oportunidad para enriquecerse.\n\nQué diferente sería el mundo si, antes de preguntarnos cuánto podemos ganar, nos preguntáramos a quién podríamos perjudicar al hacerlo.",
    "aliento": "No necesitamos conocer todas las batallas de una persona para tratarla con humanidad.",
    "literal": true,
    "imagen": "detras-de-cada-persona.jpg",
    "alt": "Un trabajador con mochila y lonchera espera el autobús al amanecer."
  },
  {
    "id": "sodoma-en-nosotros",
    "titulo": "¿Cuánto de Sodoma permanece en nosotros?",
    "cita": "Ezequiel 16:49",
    "versiculo": "«He aquí que esta fue la maldad de Sodoma tu hermana: soberbia, saciedad de pan, y abundancia de ociosidad tuvieron ella y sus hijas; y no fortaleció la mano del afligido y del menesteroso».",
    "frase": "¿De qué sirve condenar los pecados de Sodoma si hemos aprendido a convivir con su indiferencia?",
    "temas": [
      "amor",
      "misericordia"
    ],
    "reflexion": "¿Cuánto de Sodoma permanece todavía en nuestra sociedad, cuando hay alimento suficiente para tantos y, aun así, millones pasan hambre?\n\nSodoma tenía abundancia de pan, pero escasez de misericordia.\n\nHoy vemos alimentos desperdiciados mientras otros duermen con hambre, viviendas vacías mientras otros duermen en las calles y personas que acumulan riquezas aprovechándose de la necesidad ajena.\n\nNos escandalizamos al conocer la maldad de aquella ciudad, pero pocas veces nos detenemos a examinar nuestro propio corazón.\n\n¿Cuántas veces hemos tenido la oportunidad de ayudar y hemos decidido mirar hacia otro lado?\n\nQuizá sea tiempo de preocuparnos menos por señalar los pecados de aquella generación y comenzar a examinar los nuestros.",
    "aliento": "¿De qué sirve condenar los pecados de Sodoma si hemos aprendido a convivir con su indiferencia?",
    "literal": true,
    "imagen": "sodoma-en-nosotros.jpg",
    "alt": "Una persona ofrece un trozo de pan a otra junto a una ventana."
  }
,
  {
    "id": "conocer-el-cielo-o-conocer-a-dios",
    "titulo": "Conocer el cielo o conocer a Dios",
    "frase": "¿Cuánto tiempo dedicamos a conocer el cielo y cuánto a conocer a quien lo creó?",
    "cita": "Juan 17:3",
    "versiculo": "«Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado».",
    "literal": true,
    "reflexion": "Me detuve a contemplar las maravillas que Dios ha preparado para quienes le aman. Las calles de oro, las puertas de perla, las piedras preciosas, el río de la vida y aquella ciudad de dimensiones inimaginables.\n\nMientras más descubría, más preguntas surgían en mi corazón.\n\n¿Cómo será vivir allí? ¿Reconoceremos a nuestros seres queridos? ¿Qué haremos durante toda la eternidad?\n\nHasta que comprendí que había una pregunta mucho más importante que todas las anteriores.\n\n¿Realmente conozco a Dios o solamente conozco lo que ha preparado para mí?\n\nPodemos conocer las dimensiones de la Nueva Jerusalén, memorizar sus características y maravillarnos con sus promesas, pero también debemos dedicar tiempo a conocer a Jesús, escuchar su palabra y vivir conforme a su voluntad.\n\nPorque la mayor belleza del cielo será poder contemplar el rostro de aquel que tanto nos amó.",
    "historia": "Un joven soñaba con la hermosa casa que su padre estaba construyendo para él.\n\nCada día contemplaba los planos, imaginaba los jardines, recorría las habitaciones con su imaginación y se preguntaba cuánto faltaría para poder habitarla.\n\nUna tarde decidió visitar a su padre mientras trabajaba. Al acercarse, observó sus manos lastimadas, su rostro cansado y su ropa cubierta de polvo.\n\nPor primera vez se detuvo a pensar en las madrugadas, los días bajo el sol, las noches de cansancio y todas aquellas cosas a las que su padre había renunciado para construirle aquel hogar.\n\nMiró nuevamente la casa y después miró a su padre.\n\nSus ojos se llenaron de lágrimas.\n\nDurante tanto tiempo se había maravillado con lo que su padre estaba preparando para él, que había olvidado detenerse a contemplar cuánto le había costado hacerlo.\n\nDejó los planos a un lado, se acercó a él y lo abrazó.\n\n—Papá, hoy no vine a preguntarte cuándo estará lista la casa. Hoy quiero quedarme contigo.",
    "aliento": "«De nada serviría conocer cada detalle del cielo si descuidamos nuestra relación con quien nos amó primero y nos abrió sus puertas».",
    "temas": [
      "fe",
      "amor",
      "esperanza",
      "gratitud"
    ],
    "imagen": "conocer-el-cielo.webp"
  },
  {
    "id": "un-mundo-tan-grande",
    "titulo": "Un mundo tan grande",
    "frase": "En la casa de mi Padre hay muchas moradas…",
    "cita": "Juan 14:2–3",
    "versiculo": "En la casa de mi Padre hay muchas moradas. Voy a prepararles un lugar para que estén conmigo.",
    "reflexion": "Me detuve a contemplar lo inmensa que es la Tierra y me pregunté por qué los hombres se pelean tanto por ella, pudiendo haber lugar para todos.\n\nEntonces comprendí que la Tierra no se hizo pequeña, sino que la codicia del hombre se hizo demasiado grande.\n\nLo que aquí muchos consideran su mayor tesoro, allá estará debajo de nuestros pies. Y nuestro verdadero tesoro estará delante de nuestros ojos: Dios mismo.",
    "historia": "Dos vecinos discutían por una franja de tierra entre sus casas. Una tarde, uno de ellos llevó dos sillas hasta la cerca. Desde allí, los dos se quedaron mirando cómo el atardecer llenaba de oro el lago entero.",
    "aliento": "Mientras construimos nuestro hogar aquí, no olvidemos nuestro hogar eterno.",
    "temas": [
      "fe",
      "esperanza",
      "gratitud"
    ],
    "imagen": "un-mundo-tan-grande.webp"
  },
  {
    "id": "la-belleza-que-permanece",
    "titulo": "La belleza que permanece",
    "frase": "La belleza atrae, pero la forma de ser enamora; y son los valores los que hacen que el amor permanezca.",
    "cita": "1 Samuel 16:7",
    "versiculo": "Las personas miran la apariencia exterior, pero Dios mira el corazón.",
    "reflexion": "Es natural sentir admiración por la belleza exterior y tener nuestros propios gustos. Sin embargo, una apariencia no revela por sí sola el corazón de una persona. La bondad, el respeto, la honestidad y la manera en que nos cuidamos mutuamente son los cimientos de un amor que puede crecer con el tiempo. Aprendamos a mirar más allá de lo visible, con la misma dignidad y el mismo respeto que deseamos recibir.",
    "historia": "Dos personas pasean por un jardín. Al principio admiran la belleza de las flores, pero con el paso de las estaciones descubren que son la paciencia y el cuidado de sus raíces los que permiten que el jardín vuelva a florecer.",
    "aliento": "No olvides que tu valor va mucho más allá de tu apariencia. Que tus acciones reflejen la belleza de tu corazón y que el amor que construyas nazca del respeto mutuo.",
    "temas": [
      "amor",
      "fe",
      "gratitud"
    ],
    "imagen": "amar-no-es-poseer.webp"
  },
  {
    "id": "el-rio-de-la-vida",
    "titulo": "El río de la vida",
    "frase": "No puedes cruzar el mismo río dos veces, porque ni el río es el mismo ni tú eres el mismo.",
    "cita": "Eclesiastés 3:1",
    "versiculo": "Todo tiene su tiempo, y cada cosa bajo el cielo tiene su momento.",
    "reflexion": "Esta frase, atribuida a Heráclito, nos recuerda que el tiempo transforma todo, incluso aquello que creemos que permanece. Volver al mismo lugar no significa volver al mismo instante de nuestra vida. No podemos regresar al ayer, pero podemos agradecer lo vivido, aprender de ello y abrazar con esperanza lo que Dios tiene preparado para nosotros.",
    "historia": "Un viajero regresa años después al río que cruzaba de niño. Reconoce sus orillas, pero el agua ya es otra y él lleva consigo una historia distinta. Se detiene, agradece sus recuerdos y continúa su camino.",
    "aliento": "No necesitas recuperar el pasado para encontrar paz. Dios también puede acompañarte en esta nueva etapa de tu vida.",
    "temas": [
      "esperanza",
      "paz",
      "gratitud",
      "fe"
    ],
    "imagen": "interprete-del-alma.webp"
  },
  {
    "id": "no-bajes-la-guardia",
    "titulo": "No bajes la guardia",
    "frase": "Cuando el mal no logra detenerte ni vencerte, intenta distraerte. Y cuando consigue que bajes la guardia y creas que todo está bien, aprovecha ese momento para atraparte.",
    "cita": "1 Pedro 5:8",
    "versiculo": "Manténganse sobrios y alertas: el adversario ronda como león rugiente buscando a quien devorar.",
    "reflexion": "La distracción puede alejarnos poco a poco de aquello que sabemos que es importante. No vivamos con miedo ni desconfiando de todos, sino con discernimiento, oración y cuidado de nuestras decisiones. Incluso en las temporadas tranquilas, cultivemos nuestra relación con Dios.",
    "historia": "Un caminante llega a una bifurcación. Un sendero parece cómodo, pero ha dejado de seguir las señales que conoce. Se detiene, revisa su dirección y retoma el camino correcto.",
    "aliento": "Permanece atento, sin perder la serenidad: la paz y la prudencia pueden caminar juntas.",
    "temas": [
      "fe",
      "fortaleza"
    ],
    "imagen": "no-bajes-la-guardia.webp"
  },
  {
    "id": "sueno-jerusalen",
    "titulo": "Había un sueño que era Jerusalén",
    "frase": "Había un sueño que era Jerusalén.",
    "cita": "Hebreos 11:16",
    "versiculo": "Los hombres y mujeres de fe anhelaban una patria mejor, celestial; Dios les había preparado una ciudad.",
    "reflexion": "Jerusalén puede representar ese lugar de paz que el alma ha buscado durante toda su vida. Hay sueños que nos llenaron de ilusión y otros que quedaron lejos. Pero la esperanza en Dios no termina cuando cambia nuestro camino. Él sigue siendo refugio en medio de la nostalgia y la incertidumbre.",
    "historia": "Un peregrino observa Jerusalén al amanecer. Ha recorrido caminos difíciles y aún le falta avanzar, pero la luz sobre las murallas le recuerda por qué empezó a caminar.",
    "aliento": "Aunque algunos sueños queden atrás, aún hay esperanza y un lugar de descanso para tu alma.",
    "temas": [
      "fe",
      "esperanza",
      "paz"
    ],
    "imagen": "sueno-jerusalen.webp"
  },
  {
    "id": "de-rodillas-ante-dios",
    "titulo": "De rodillas ante Dios, de pie ante la adversidad",
    "frase": "Quien vive de rodillas delante de Dios, confiando en Él, permanece de pie ante cualquier desafío.",
    "cita": "Daniel 6:10",
    "versiculo": "Daniel siguió orando y dando gracias a Dios tres veces al día, como era su costumbre, aun cuando se enteró de la prohibición.",
    "reflexion": "La verdadera fortaleza no consiste en creer que podemos con todo. Consiste en reconocer nuestra necesidad de Dios, incluso cuando las circunstancias nos intimidan. Daniel no cambió su vida de oración cuando llegó la dificultad; la confianza que cultivó en los días tranquilos lo acompañó en los momentos de peligro.",
    "historia": "Daniel abrió sus ventanas y oró como lo hacía cada día. Su valentía nació de una relación con Dios que no dependía de las circunstancias.",
    "aliento": "No tienes que afrontar tus desafíos con tus propias fuerzas. Puedes descansar en Dios y pedir ayuda.",
    "temas": [
      "fe",
      "fortaleza"
    ],
    "imagen": "de-rodillas-ante-dios.webp"
  },
  {
    "id": "sonreir-y-callar",
    "titulo": "La sabiduría de sonreír y saber callar",
    "frase": "El silencio y la sonrisa son dos armas poderosas del alma: una sonrisa puede resolver muchos conflictos, y un silencio prudente puede evitar que comiencen.",
    "cita": "Proverbios 15:1",
    "versiculo": "Una respuesta amable calma la ira, mientras que las palabras ásperas la avivan.",
    "reflexion": "No toda provocación merece una respuesta inmediata. Una actitud serena puede abrir espacio para el entendimiento y el silencio prudente puede evitar heridas innecesarias. Sin embargo, guardar silencio no significa permitir injusticias: también hay momentos en los que hablar con respeto y firmeza es necesario.",
    "historia": "Dos personas discuten. Una decide escuchar antes de responder; cuando encuentra las palabras adecuadas, la conversación puede continuar sin más reproches.",
    "aliento": "Que tu manera de hablar y tu manera de callar nazcan de la sabiduría, no del miedo.",
    "temas": [
      "paz",
      "amor"
    ],
    "imagen": "sonreir-y-callar.webp"
  },
  {
    "id": "batallas-del-alma",
    "titulo": "Cuando el alma enfrenta sus propias batallas",
    "frase": "Es interesante que los momentos más importantes de la vida deben ser vividos en soledad. Sin importar a cuántos tengamos a nuestro alrededor, los momentos álgidos siempre se enfrentan en la soledad. Así es la vida, y así será la muerte.",
    "cita": "Salmos 23:4",
    "versiculo": "Aunque atraviese un valle oscuro, no temeré, porque tú estás conmigo.",
    "reflexion": "Hay experiencias íntimas que nadie puede vivir exactamente en nuestro lugar. Podemos estar rodeados de personas y aun así sentir que llevamos una lucha interior. Pero sentir soledad no significa estar abandonados. Dios conoce lo que no sabemos expresar, y podemos permitir que otras personas nos acompañen en los días difíciles.",
    "historia": "Un viajero atraviesa un valle al anochecer. Aunque nadie puede dar cada paso por él, una lámpara le ilumina el sendero y una voz amiga le recuerda que no tiene que caminar sin compañía.",
    "aliento": "No debes cargar solo con todo lo que duele. Tu vida merece cuidado, compañía y esperanza.",
    "temas": [
      "fe",
      "fortaleza",
      "paz"
    ],
    "imagen": "batallas-del-alma.webp"
  },
  {
    "id": "lagrimas-y-alegria",
    "titulo": "Cuando las lágrimas se convierten en alegría",
    "frase": "Quien siembra en lágrimas regresará feliz. Alégrate; al final y por siempre recordarás y te alegrarás en todo lo que Dios hizo.",
    "cita": "Salmos 126:5–6",
    "versiculo": "Quienes sembraron con lágrimas cosecharán con alegría; el que llevó la semilla llorando regresará con gozo llevando sus gavillas.",
    "reflexion": "Hay temporadas en las que seguir adelante exige más de lo que imaginábamos. Las lágrimas no son una señal de fracaso; muchas veces acompañan esfuerzos, despedidas y aprendizajes. En Dios podemos encontrar una esperanza que nos sostiene mientras llega un tiempo distinto, aunque no sepamos cuándo.",
    "historia": "Un agricultor siembra mientras llueve y la tierra parece vacía. Con paciencia cuida su campo, hasta que un día contempla los frutos de lo que había sembrado.",
    "aliento": "No desprecies lo que hoy siembras con esfuerzo. Tus lágrimas merecen consuelo y tu mañana merece esperanza.",
    "temas": [
      "esperanza",
      "fe",
      "fortaleza"
    ],
    "imagen": "lagrimas-y-alegria.webp"
  },
  {
    "id": "dios-sabe-lo-que-hace",
    "titulo": "Confía, Dios sabe lo que hace",
    "frase": "Nuestro Dios siempre sabe lo que hace. Al final, Dios hace que todo termine bien.",
    "cita": "Romanos 8:28",
    "versiculo": "Dios obra en todas las cosas para el bien de quienes lo aman y han sido llamados conforme a su propósito.",
    "reflexion": "Confiar no significa que comprendamos todas las circunstancias ni que cada situación terminará como deseamos. Significa que podemos descansar en el amor de Dios aun cuando no veamos una respuesta. Él puede traer bien incluso de aquello que ahora nos cuesta comprender.",
    "historia": "Un caminante atraviesa una senda cubierta por la niebla. No distingue el final, pero puede avanzar con prudencia, descansando cuando lo necesita y confiando en la dirección que conoce.",
    "aliento": "No necesitas entenderlo todo hoy. Descansa en Dios y permite que cada día tenga su propio tiempo.",
    "temas": [
      "fe",
      "esperanza",
      "paz"
    ],
    "imagen": "dios-sabe-lo-que-hace.webp"
  },
  {
    "id": "hacer-el-bien-en-silencio",
    "titulo": "El valor de hacer el bien en silencio",
    "frase": "La sal nunca es elogiada por formar parte del manjar, pero cuando falta, todos notan su ausencia. Seamos buenos en lo que hacemos, sin esperar elogios. Cuando no estemos, sentirán nuestra falta.",
    "cita": "Mateo 5:13",
    "versiculo": "Jesús llamó a sus discípulos la sal de la tierra.",
    "reflexion": "Las acciones sencillas que realizamos con amor pueden tener un valor enorme aunque nadie las celebre. La verdadera bondad no necesita aplausos para ser sincera. Hagamos el bien por convicción, sin olvidar que nosotros también merecemos respeto y cuidado.",
    "historia": "En una mesa familiar, nadie suele mencionar la sal que da sabor al pan. Sin embargo, su presencia discreta hace una diferencia. Así también sucede con muchos gestos cotidianos de servicio.",
    "aliento": "Que tu bondad no dependa del reconocimiento, sino del amor con que eliges vivir.",
    "temas": [
      "amor",
      "gratitud",
      "fe"
    ],
    "imagen": "hacer-el-bien-en-silencio.webp"
  },
  {
    "id": "amar-no-es-poseer",
    "titulo": "Amar no es poseer",
    "frase": "Aquel que quiere ser amado debe querer la libertad del otro, porque si lo somete, lo vuelve objeto, y de un objeto no se puede recibir amor.",
    "cita": "1 Corintios 13:5",
    "versiculo": "El amor no busca su propio interés ni se comporta de manera egoísta.",
    "reflexion": "Amar de verdad implica reconocer que la otra persona tiene voluntad, dignidad y decisiones propias. El cariño no se impone ni se obtiene mediante el control. La libertad permite que el amor sea una elección sincera y no una obligación.",
    "historia": "Dos aves vuelan sobre un prado. Ninguna necesita encerrar a la otra para compartir el cielo. La belleza de su encuentro está en que pueden elegir permanecer cerca.",
    "aliento": "Que el amor que des y el amor que recibas estén siempre acompañados de respeto y libertad.",
    "temas": [
      "amor",
      "paz"
    ],
    "imagen": "amar-no-es-poseer.webp"
  },
  {
    "id": "reconocer-tu-valor",
    "titulo": "Aprende a reconocer tu valor",
    "frase": "No puedes obligar a nadie a valorarte, pero sí puedes elegir dónde no quedarte.",
    "cita": "Isaías 43:4",
    "versiculo": "Dios expresa a su pueblo que es precioso y digno de honra a sus ojos, y que lo ama.",
    "reflexion": "Tu valor no depende de que otra persona reconozca lo que eres. Puedes amar con sinceridad sin permanecer en lugares donde constantemente se vulnera tu dignidad. Establecer límites saludables no es falta de amor: también es cuidar la vida que Dios te ha dado.",
    "historia": "Una persona deja atrás una puerta que nunca se abre y encuentra un jardín donde puede respirar con tranquilidad. A veces cambiar de dirección es una manera de cuidarse.",
    "aliento": "No necesitas demostrar tu valor para merecer respeto. Camina hacia aquello que te permita vivir en paz.",
    "temas": [
      "amor",
      "fortaleza",
      "paz"
    ],
    "imagen": "reconocer-tu-valor.webp"
  },
  {
    "id": "dios-base-felicidad",
    "titulo": "Dios es la base de la felicidad",
    "frase": "Teme a Dios y procura conocerlo de verdad. Comprende que el tiempo que tardes en conocerlo será también el tiempo que tardes en encontrar la verdadera felicidad. Dios es la base de la felicidad.",
    "cita": "Salmos 16:11",
    "versiculo": "En la presencia de Dios hay plenitud de gozo; Él muestra el camino de la vida.",
    "reflexion": "El temor de Dios nace del respeto y el reconocimiento de su grandeza, no de vivir aterrorizados. Conocerlo es un camino de confianza, humildad y amor que puede transformar nuestra forma de ver la vida. La alegría profunda no exige vivir sin tristeza ni dificultades.",
    "historia": "Al comenzar el día, alguien abre su Biblia y guarda unos minutos de silencio. Poco a poco descubre que la paz puede crecer en las pequeñas decisiones de cada jornada.",
    "aliento": "Busca a Dios con sinceridad, sin prisa y sin culpa; la fe también crece en los pequeños momentos.",
    "temas": [
      "fe",
      "paz",
      "gratitud"
    ],
    "imagen": "dios-base-felicidad.webp"
  },
  {
    "id": "lideres-que-sirven",
    "titulo": "Líderes que cuidan de su gente",
    "frase": "Una ciudad no crece sin líderes que se encarguen de su gente.",
    "cita": "Proverbios 29:2",
    "versiculo": "Cuando gobiernan los justos, el pueblo se alegra; cuando gobierna el malvado, el pueblo gime.",
    "reflexion": "Liderar no consiste solamente en ocupar un lugar importante. Es poner las capacidades al servicio de los demás, escuchar sus necesidades y tomar decisiones con justicia. Una comunidad crece cuando nadie olvida la dignidad de quienes la forman.",
    "historia": "Un vecino reúne a su comunidad para recuperar un espacio abandonado. En vez de ordenar desde lejos, trabaja a su lado y escucha sus propuestas. El jardín que construyen pertenece a todos.",
    "aliento": "Que toda responsabilidad que recibas se convierta en una oportunidad de servir.",
    "temas": [
      "amor",
      "fe"
    ],
    "imagen": "lideres-que-sirven.webp"
  },
  {
    "id": "la-fe-de-job",
    "titulo": "La fe cuando no comprendemos",
    "frase": "Creí que porque era justo, era mi derecho tener tu protección.",
    "cita": "Job 2:10",
    "versiculo": "Job respondió que no debían aceptar solo lo bueno de Dios y rechazar toda adversidad.",
    "reflexion": "La historia de Job nos recuerda que el dolor no siempre es el resultado de una falta o de una fe insuficiente. Podemos hacer lo correcto y aun así atravesar pruebas. La fe no exige negar el sufrimiento: también permite preguntar, lamentar y buscar consuelo delante de Dios.",
    "historia": "Un árbol resiste una tormenta. Algunas ramas se rompen y sus raíces necesitan tiempo para recuperarse. Su resistencia no significa que haya sido inmune al viento.",
    "aliento": "Tus dificultades no demuestran que Dios te haya abandonado ni disminuyen tu valor.",
    "temas": [
      "fe",
      "fortaleza",
      "esperanza"
    ],
    "imagen": "la-fe-de-job.webp"
  },
  {
    "id": "volver-a-casa",
    "titulo": "Volver a casa",
    "frase": "¿Adónde vuelves cuando lo pierdes todo? Vuelves a casa.",
    "cita": "Lucas 15:18–20",
    "versiculo": "El hijo decidió levantarse y volver a su padre; todavía estaba lejos cuando su padre lo vio y corrió a recibirlo.",
    "reflexion": "Cuando nuestras seguridades desaparecen, solemos anhelar un lugar donde podamos descansar y ser recibidos con amor. En la parábola del hijo pródigo, el regreso encuentra los brazos abiertos del padre. En Dios podemos encontrar ese refugio, y también podemos buscar personas y lugares seguros que nos sostengan.",
    "historia": "Un viajero regresa cansado después de un largo camino. Al acercarse a casa, ve una luz encendida en la ventana. Allí puede descansar y comenzar de nuevo.",
    "aliento": "Incluso después de un camino difícil, todavía puedes volver a empezar.",
    "temas": [
      "fe",
      "esperanza",
      "amor",
      "paz"
    ],
    "imagen": "volver-a-casa.webp"
  },
  {
    "id": "interprete-del-alma",
    "titulo": "Vuélvete un intérprete",
    "frase": "¿Cuántos idiomas hay en el mundo? Hay tantos idiomas como personas en el mundo, y cada persona habla su propia lengua. Por eso se malinterpreta tanto; luego no se entienden y, al final, se ofenden. Vuélvete un intérprete.",
    "cita": "Santiago 1:19",
    "versiculo": "Sean prontos para escuchar, lentos para hablar y lentos para enojarse.",
    "reflexion": "Cada persona vive y expresa sus emociones desde una historia distinta. Muchas diferencias no nacen de la mala intención, sino de no comprender cómo el otro percibe las cosas. Escuchar con paciencia, preguntar y permitir que alguien explique sus palabras puede evitar heridas innecesarias.",
    "historia": "Dos amigos miran el mismo río desde orillas distintas. Cuando cruzan el puente y conversan, descubren que cada uno veía algo que el otro no podía ver.",
    "aliento": "Antes de juzgar las palabras de alguien, procura escuchar el corazón que intenta expresarlas.",
    "temas": [
      "amor",
      "paz"
    ],
    "imagen": "interprete-del-alma.webp"
  },
  {
    "id": "rodear-la-montana",
    "titulo": "Cuando el dolor parece una montaña",
    "frase": "Cuando el dolor parezca una montaña, no intentes moverla a empujones; cambia tu perspectiva. A veces, rodear la montaña es el camino más corto hacia tu paz.",
    "cita": "Isaías 43:19",
    "versiculo": "Dios anuncia que hará algo nuevo y abrirá camino en el desierto y ríos en la tierra árida.",
    "reflexion": "No todo obstáculo debe enfrentarse del mismo modo. A veces insistir en una solución nos agota, y detenernos para mirar desde otra perspectiva puede revelar alternativas. Descansar, aceptar lo que no podemos cambiar y pedir ayuda también son maneras de avanzar.",
    "historia": "Un senderista intenta subir por una ladera demasiado empinada. Cuando se permite mirar el paisaje, descubre una senda que rodea la montaña y lo conduce a su destino con mayor seguridad.",
    "aliento": "Cambiar de camino no significa rendirse. También puedes elegir una ruta que cuide tu paz.",
    "temas": [
      "fortaleza",
      "esperanza",
      "paz"
    ],
    "imagen": "rodear-la-montana.webp"
  },
  {
    "id": "sabiduria-de-la-calma",
    "titulo": "La sabiduría de la calma",
    "frase": "La sabiduría no se encuentra en la prisa de los días, sino en la calma profunda donde las aguas se detienen para reflejar el cielo. Muchos caminan buscando respuestas fuera, cuando las llaves que abren las puertas más cerradas siempre han estado en el bolsillo de tu propia alma.",
    "cita": "Salmos 46:10 · Salmos 131:2 · Proverbios 20:5",
    "versiculo": "Dios invita a detenernos y reconocerlo. El salmista describe su alma calmada como un niño junto a su madre. Los pensamientos profundos del corazón son como aguas hondas que una persona entendida puede sacar a la luz.",
    "reflexion": "No todas las respuestas aparecen cuando corremos detrás de ellas. A veces necesitamos detenernos, orar, escucharnos y dejar que nuestras emociones encuentren calma. En ese silencio podemos reconocer necesidades, decisiones y aprendizajes que la prisa había ocultado. También es sabio buscar orientación cuando la necesitamos.",
    "historia": "Un lago agitado por el viento no puede reflejar el cielo con claridad. Cuando sus aguas se aquietan, aparece una imagen que siempre estuvo allí, aunque antes no podía verse.",
    "aliento": "No tengas prisa por resolverlo todo. Permite que Dios te acompañe en el silencio y que tu alma encuentre descanso.",
    "temas": [
      "paz",
      "fe",
      "esperanza"
    ],
    "imagen": "sabiduria-de-la-calma.webp"
  }
];
  const crear = (tag, clase, texto) => {
    const n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto) n.textContent = texto;
    return n;
  };
  function seccion(titulo, texto, clase) {
    const s = crear("section", clase || "rfc-seccion");
    s.append(crear("h3", "", titulo), crear("p", "", texto));
    return s;
  }
  function iniciar() {
    const vista = document.getElementById("vista-reflexiones");
    if (!vista) { console.warn("Refugio: no se encontró la sección vista-reflexiones."); return; }
    const ejemplo = vista.querySelector("article.tarjeta");
    const contenedor = ejemplo ? ejemplo.parentElement : vista;
    const plantillaFavorito = ejemplo && ejemplo.querySelector("[data-favorito]");
    if (!document.getElementById("refugio-nuevas-estilos")) {
      const estilo = crear("style"); estilo.id = "refugio-nuevas-estilos";
      estilo.textContent = `
        .refugio-nueva > img { display: block; width: 100%; height: auto; aspect-ratio: 16/10; object-fit: cover; }
        .refugio-nueva .refugio-nueva-frase { line-height: 1.65; }
        .refugio-nueva .rfc-lectura { margin-top: 1rem; text-align: left; width: 100%; box-sizing: border-box; }
        .refugio-nueva .rfc-resumen { cursor: pointer; padding: .8rem 1rem; border: 1px solid #7b9b7a; border-radius: .8rem; font-weight: 600; }
        .refugio-nueva .rfc-resumen:focus-visible { outline: 2px solid #7b9b7a; outline-offset: 3px; }
        .refugio-nueva .rfc-cuerpo { padding: 1rem; border: 1px solid rgba(123,155,122,.55); border-top: 0; border-radius: 0 0 .8rem .8rem; overflow-wrap: anywhere; }
        .refugio-nueva .rfc-cuerpo section { margin: 0 0 1.1rem; padding: 0; }
        .refugio-nueva .rfc-cuerpo h3 { text-align: left; font-size: 1.05rem; margin: 0 0 .5rem; color: inherit; }
        .refugio-nueva .rfc-cuerpo p { text-align: left; line-height: 1.7; margin: 0; color: inherit; }
        .refugio-nueva .rfc-cuerpo .rfc-versiculo, .refugio-nueva .rfc-cuerpo .rfc-aliento { padding: .9rem; border-radius: .6rem; background: rgba(123,155,122,.13); }
        .refugio-nueva .rfc-nota { display: block; font-size: .78rem; opacity: .8; margin-top: .4rem; }
      `;
      document.head.append(estilo);
    }
    for (const r of reflexiones) {
      const id = "ref-0812-" + r.id;
      if (document.getElementById(id)) continue;
      const articulo = crear("article", "tarjeta refugio-nueva"); articulo.id = id;
      articulo.dataset.categorias = r.temas.join(",");
      const img = crear("img"); img.src = new URL("imagenes/" + r.imagen, base).href;
      img.alt = r.alt || "Ilustración de " + r.titulo; img.loading = "lazy"; img.decoding = "async";
      articulo.append(img);
      const contenido = crear("div", "contenido");
      contenido.append(crear("h2", "", r.titulo), crear("p", "refugio-nueva-frase", "«" + r.frase + "»"), crear("p", "refugio-nueva-cita", r.cita));
      if (plantillaFavorito) {
        const fav = plantillaFavorito.cloneNode(true);
        fav.removeAttribute("id"); fav.dataset.favorito = id;
        if (fav.matches("button")) fav.type = "button";
        fav.setAttribute("aria-pressed", "false");
        fav.classList.remove("activo", "activa", "favorito-activo", "guardado", "seleccionado", "is-favorite");
        contenido.append(fav);
      } else {
        const fav = crear("button", "boton-favorito", "♡ Guardar en favoritos");
        fav.type = "button"; fav.dataset.favorito = id; fav.setAttribute("aria-pressed", "false"); contenido.append(fav);
      }
      const detalles = crear("details", "rfc-lectura");
      const resumen = crear("summary", "rfc-resumen", "📖 Leer reflexión completa");
      const cuerpo = crear("div", "rfc-cuerpo");
      const versiculo = seccion("📖 " + r.cita, r.versiculo, "rfc-versiculo");
      if (!r.literal) versiculo.append(crear("small", "rfc-nota", "Pasaje expresado en palabras sencillas."));
      cuerpo.append(versiculo, seccion("🕊️ Reflexión", r.reflexion), ...(r.historia ? [seccion(r.literal ? "🌱 Una pequeña historia" : "🌱 Una pequeña ilustración", r.historia)] : []), seccion("♡ Una palabra de aliento", r.aliento, "rfc-aliento"));
      if (r.literal) cuerpo.querySelectorAll("p").forEach(p => { p.style.whiteSpace = "pre-line"; if (p.textContent === r.aliento) p.style.fontWeight = "bold"; if (p.textContent === r.reflexion) { const pregunta = r.reflexion.split(String.fromCharCode(10)).find(t => t.startsWith("¿Realmente")); if (pregunta) { const [antes, despues] = r.reflexion.split(pregunta); p.replaceChildren(antes, crear("strong", "", pregunta), despues); } } }); detalles.append(resumen, cuerpo); detalles.addEventListener("toggle", () => { resumen.textContent = detalles.open ? "Cerrar reflexión" : "📖 Leer reflexión completa"; });
      contenido.append(detalles); articulo.append(contenido); contenedor.append(articulo);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, {once:true});
  else iniciar();
})();
