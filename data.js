/**
 * data.js - Contenido completo del Calendario de Adviento 2026 (1 al 24 de Diciembre)
 * Constantes editables al inicio y datos estructurados para los 24 módulos interactivos.
 */

const WHATSAPP_NUMBER = "593995958431"; // Editable: tu número con código de país sin '+'
const START_RELATIONSHIP_DATE = "2026-07-10T00:00:00-05:00";
const DAY2_YOUTUBE_ID = "UIaTLEt7AhI"; // Antídoto - Alex Ponce
const DAY19_YOUTUBE_ID = "4inSrb62DEs"; // Video saludo Día 19 (Oculto en YouTube)

const ADVENT_DATA = [
  {
    day: 1,
    type: "letter",
    isMilestone: false,
    category: "Carta de Bienvenida",
    title: "Carta de Bienvenida",
    previewQuote: "El comienzo de 24 días hechos con amor...",
    content: {
      headline: "Bienvenida a Nuestros 24 Días",
      salutation: "Para mi persona favorita:",
      body: `Estuvo muy buena la idea empezar diciembre dándote algo distinto. Este calendario está hecho con amor y pensando en cada detalle que nos identifica.\n\nDesde hoy hasta el 24 de diciembre se irá desbloqueando una sorpresa cada día: hay recuerdos nuestros, música, retos, vales para cuando nos veamos y algunas cosas escondidas que fui armando poco a poco para sacarte una sonrisa incluso en los días en que estemos ocupados.\n\nNo hace falta que corras: ábrelo día a día, a tu ritmo, y recuerda siempre lo mucho que te amo. ¡Bienvenida a nuestros 24 días, mi Nao!`,
      signature: "Con todo mi amor ❤️"
    }
  },
  {
    day: 2,
    type: "song",
    isMilestone: false,
    category: "Canción Dedicada",
    title: "Antídoto - Alex Ponce",
    previewQuote: "Una letra que siempre me hace pensar en ti...",
    content: {
      songTitle: "Antídoto — Alex Ponce",
      youtubeId: DAY2_YOUTUBE_ID,
      quote: "Me quitaste el miedo a volver a amar a alguien más\nY a encontrar mi otra mitad\nPensé que no iba a poder volver a ser yo",
      body: "Esta parte de la letra cada que la escucho pienso en ti porque aunque no lo creas tú me hiciste perder ese miedo, si me vas a decir 'Pero yo no te enamoré', el simple hecho de conocerte, acercarme más a ti, cuando ya tenías confianza conmigo y cuando admitiste que te gustaba y luego el perdonarme por mi comportamiento en segundo semestre y aceptar besarme en la fiesta, todas esas cosas vienen a mi mente cuando escucho ese párrafo de la canción."
    }
  },
  {
    day: 3,
    type: "voucher",
    isMilestone: false,
    singleUse: true,
    category: "Vale Especial",
    title: "Comodín de la Razón",
    previewQuote: "Válido por tener la razón automáticamente...",
    content: {
      voucherTitle: "Comodín de tener la razón automáticamente (Válido por 1 uso)",
      voucherDesc: "Presenta este vale en cualquier debate o discusión y automáticamente ganarás sin derecho a réplica.",
      whatsappMessage: "¡Hola mi ale! Hoy quiero canjear mi Vale del Día 3: Comodín de tener la razón automáticamente 😌✨"
    }
  },
  {
    day: 4,
    type: "photo",
    isMilestone: false,
    category: "Recuerdo Fotográfico",
    title: "Nuestro Recuerdo en ESPOL",
    previewQuote: "Un día inolvidable con abrazo incluido...",
    content: {
      img: "assets/dia4.jpg",
      caption: "Recuerdo del Lago • ESPOL",
      body: "Bueno este día creo que tú lo odias y yo también porque no pude hacer mucho para recuperarlo y me sentí un poco con culpa ese día; no quería que te metieras al agua porque sentía que debía de hacerlo yo pero al final no ocurrió nada, solo me viste en boxer jsjs. Lo único bonito para mí ese día fue que luego de que llamaras a tu mamá nos quedamos abrazados y nos dimos un beso con las bacterias del lago de ESPOL."
    }
  },
  {
    day: 5,
    type: "quiz_wallpaper",
    isMilestone: false,
    category: "Mini-Quiz",
    title: "Quiz de Nosotros + Regalo",
    previewQuote: "Responde 5 preguntas para desbloquear tu sorpresa...",
    content: {
      wallpaperImg: "assets/dia5_wallpaper.png",
      downloadName: "Nuestro_Wallpaper.png",
      questions: [
        {
          id: 1,
          type: "single",
          question: "¿Cuándo es mi cumpleaños?",
          options: ["25 de febrero", "25 de abril", "25 de enero", "25 de mayo"],
          correct: "25 de enero",
          progressiveHints: [
            "Pista: Termina en o",
            "Pista: Termina en ro",
            "Pista: Termina en ero",
            "Pista: Termina en nero"
          ]
        },
        {
          id: 2,
          type: "single",
          question: "¿Cómo fue nuestro primer beso (pico)?",
          options: ["Yo te lo robé.", "Fue por equivocación.", "Tú me besaste."],
          correct: "Fue por equivocación.",
          hint: "Pista: Nos íbamos a dar un beso de despedida en la mejilla."
        },
        {
          id: 3,
          type: "single",
          question: "¿En dónde fue nuestro primer beso?",
          options: ["En la ESPOL", "En la casa de tu tío", "En el coliseo viejo", "En el bus de CityMall"],
          correct: "En el bus de CityMall",
          hint: "En esta no hay pista porque si te la sabes."
        },
        {
          id: 4,
          type: "single",
          question: "¿Cómo se llamó nuestro server de Minecraft?",
          options: ["Nale", "Alemi", "NA"],
          correct: "Alemi",
          hint: "Pista: combinación de mis primeras 3 letras iniciales de mi nombre y 2 tuyas."
        },
        {
          id: 5,
          type: "multi",
          question: "¿Quién me gusta/encanta/fascina y me vuelvo loco por esa personita?",
          options: ["Naomi", "Gabriela", "Porras", "Gomez"],
          errorMsg: "¡Faltan partes de esa personita! Selecciona todas ❤️"
        }
      ]
    }
  },
  {
    day: 6,
    type: "capsule_puzzle",
    isMilestone: true,
    category: "Sorpresa Mayor ⭐",
    title: "⭐ Cápsula: Ábrelo cuando...",
    previewQuote: "5 sobres emocionales + un rompecabezas secreto...",
    content: {
      puzzleImg: "assets/dia6_puzzle.jpg",
      items: [
        {
          id: "estresada",
          label: "Ábrelo cuando hayas tenido un día pesado o estés estresada",
          text: "Respira un segundo. Sé que a veces sientes que tienes mil cosas encima, pero quiero que recuerdes lo capaz que eres. No tienes que resolverlo todo hoy; haz una pausa, toma agua y avísame si necesitas que te escuche, te distraiga o simplemente te acompañe en silencio."
        },
        {
          id: "extranes",
          label: "Ábrelo cuando me extrañes",
          text: "Si abriste esto, seguro yo también estoy pensando en ti. Cierra los ojos un momento e imagina ese abrazo largo que nos damos cuando por fin nos vemos. Falta poco para volver a vernos; mientras tanto, aquí sigo junto a ti."
        },
        {
          id: "aburrida",
          label: "Ábrelo cuando estés aburrida",
          text: "Si abriste esta carta es porque estás aburrida (o eres demasiado curiosa jaja), no sé por qué estás aburrida y lamento de verdad muchísimo no poder estar ahí para platicar contigo, molestarte, morderte o ¡qué sé yo!, algo :( pero así son las cosas por desgracia. Te dejo este rompecabezas para que te distraigas un rato y veas qué imagen escondí aquí para ti.",
          hasPuzzle: true
        },
        {
          id: "insegura",
          label: "Ábrelo cuando te sientas insegura",
          text: "Si te sientes así, te recordaré que cuando fue segundo semestre no pensé en ni siquiera conocer a otra persona, porque tú eres maravillosa, deportiva, guapa, sexy, cariñosa, estudiosa, responsable, hermosa, preciosa; así que ni pienses que me llamará la atención alguien más porque solo te amo a ti y esto no se acabará hasta que tú mi Nao lo decidas. Te amo mucho ok? <3"
        },
        {
          id: "porqueteamo",
          label: "Ábrelo cuando quieras recordar por qué te amo",
          text: "Te amo porque contigo todo se siente más bonito. Me encanta cómo eres, la paz que me das cuando estamos juntos y cómo haces que hasta el plan más simple se vuelva mi parte favorita del día."
        }
      ]
    }
  },
  {
    day: 7,
    type: "list",
    isMilestone: false,
    interactiveChecklist: false,
    category: "Admiración",
    title: "Cosas que admiro de ti",
    previewQuote: "Cinco cosas que me enamoran de tu forma de ser...",
    content: {
      subtitle: "Hay muchísimo más, pero hoy quiero recordarte estas 5 cosas:",
      items: [
        "Tus lindas, blancas y hermosas piernas: Creo que esto no entra aquí pero ME ENCANTAN, por eso siempre ves que te tocó los muslos.",
        "Tu responsabilidad con el estudio: Es algo que me impresiona porque no solo estudias, haces varios deportes y aun así tienes buenas notas, eres impresionante.",
        "Tu forma de querer y estar al pendiente de los tuyos: Siempre buscas cómo estar ahí para alguien que la está pasando mal, como cuando te conté lo de mi abuelita buscaste estar cerca mío.",
        "Tu ternura: Ese lado tierno que sacas cuando solo estamos los dos.",
        "Tus ganas de experimentar cosas nuevas: Tanto como nuestros momentos o como querer participar en un hackathon o hacer senderismo."
      ]
    }
  },
  {
    day: 8,
    type: "map",
    isMilestone: false,
    category: "Mapa de Recuerdos",
    title: "Nuestros Lugares en Guayaquil",
    previewQuote: "9 puntos en el mapa llenos de historia juntos...",
    content: {
      subtitle: "Toca cada pin en el mapa para leer nuestro recuerdo:",
      locations: [
        { name: "Malecón 2000", coords: [-2.1962, -79.8805], emoji: "🌊", text: "Bonito paseo, que hasta tu mamá se enteró" },
        { name: "San Marino", coords: [-2.1687, -79.8984], emoji: "🛍️", text: "Hay que ir por otro oak confirma🫥" },
        { name: "Riocentro Norte", coords: [-2.1325, -79.8992], emoji: "🍦", text: "Sin palabras🫣" },
        { name: "City Mall", coords: [-2.1408, -79.9089], emoji: "🚌", text: "Nuestro point de reunion más cercano de los dos" },
        { name: "ESPOL (Campus Gustavo Galindo)", coords: [-2.1455, -79.9652], emoji: "🎓", text: "Nuestro nido de amor" },
        { name: "Parque Samanes", coords: [-2.1042, -79.9035], emoji: "🌳", text: "Mi mentora en andar en bicicleta" },
        { name: "Supercines Orellana", coords: [-2.1558, -79.8980], emoji: "🎬", text: "Rica estuvo la pizza😋" },
        { name: "Casa de tu tío", coords: [-2.129784, -79.903692], emoji: "🏡", text: "Fue complicado buscar esta ubicación" },
        { name: "Mall del Norte", coords: [-2.1252, -79.9056], emoji: "✨", text: "Linda te veias probandote la camisa😘" }
      ]
    }
  },
  {
    day: 9,
    type: "voucher",
    isMilestone: false,
    singleUse: true,
    category: "Vale Gastronómico",
    title: "Vale por un Smart Roll",
    previewQuote: "Un antojito delicioso canjeable cuando quieras...",
    content: {
      voucherTitle: "Vale por un Smart Roll (canjeable cuando quieras)",
      voucherDesc: "Válido por un delicioso Smart Roll en el momento que más se te antoje. ¡Solo avísame y vamos por él!",
      whatsappMessage: "¡Hola mi ale! Quiero canjear mi Vale del Día 9: ¡Un Smart Roll! 🍣😋"
    }
  },
  {
    day: 10,
    type: "anniversary",
    isMilestone: false,
    category: "Aniversario",
    title: "Certificado Oficial de Noviazgo",
    previewQuote: "Inmortalizando nuestro 10 de julio de 2026...",
    content: {
      img: "assets/dia10_chat.jpg",
      certHeader: "CERTIFICADO OFICIAL DE NOVIAZGO",
      certSubheader: "República del Amor • Campus ESPOL, Guayaquil",
      person1: "Alejandro Rafael Merino Pluas",
      person2: "Naomi Gabriela Porras Gomez",
      dateLabel: "10 de Julio de 2026",
      locationLabel: "ESPOL • Entre la Facultad de FCV y Conduespol",
      story: "Por medio del presente documento queda oficialmente inmortalizado que el 10 de julio de 2026, en el campus de la ESPOL (entre la facultad de FCV y Conduespol), durante una tarde planeada para pintar cuadros juntos, lo que parecía una pintura normal resultó ser una propuesta sorpresa de noviazgo aceptada con el corazón.",
      clauses: [
        "Derecho mutuo a saber cómo está el otro en todo momento.",
        "Compromiso absoluto de no ocultarnos nada.",
        "Estar siempre presentes y apoyarnos en los momentos difíciles.",
        "Derecho libre a besar cada vez que uno de los dos quiera.",
        "Derecho a ser atrevidos, siempre con autorización de la otra persona."
      ]
    }
  },
  {
    day: 11,
    type: "flip_cards",
    isMilestone: false,
    category: "Recuerdos Ocultos",
    title: "3 Cápsulas de Recuerdos",
    previewQuote: "Toca cada carta para voltearla y descubrir su historia...",
    content: {
      cards: [
        {
          frontTitle: "Cuando supe que me gustabas",
          frontIcon: "💘",
          text: "Este relato lo dejaré inmortalizado en este calendario. La primera vez que te vi en el pre me llamaste muchísimo la atención y eso que estabas seria; me pareciste muy bonita e interesante y qué bueno que coincidimos y pude conocerte en esos días. Yo diría que tu inocencia, tu hermosura, tu color de piel y tu personalidad fue lo que hizo que me ponga las pilas para poder acercarme más y más. No fue para nada fácil acercarme sentimentalmente a ti ya que eras un poco cerrada en ese aspecto. Pero cuando estuvimos en semestre y me acompañaste a mi clase de ARP, al momento de despedirnos sentí algo en nuestras miradas y me di cuenta que lo había logrado y también de que me gustabas mucho."
        },
        {
          frontTitle: "Detalle tuyo",
          frontIcon: "🏮",
          text: "La lámpara de Hollow Knight: en el momento que me lo diste no sabía qué decirte porque estaba muy bonita, no tenía palabras por ese esfuerzo que hiciste, pero que sepas que te quedó muy bonitooooooooo y la tengo en una mesita donde también están nuestros cuadros.",
          img: "assets/dia11_detalle.jpg"
        },
        {
          frontTitle: "Recuerdo chistoso",
          frontIcon: "😂",
          text: "Diría yo que este es un recuerdo demasiado chistoso porque nunca te he visto tan roja riéndote por ponerle stickers en la espalda a Jesús cuando estábamos en el pre, tan bonita te veías.",
          img: "assets/dia11_stickers.jpg"
        }
      ]
    }
  },
  {
    day: 12,
    type: "newspaper",
    isMilestone: true,
    category: "Sorpresa Mayor ⭐",
    title: "⭐ Love in Our Times",
    previewQuote: "Edición Especial de Diciembre de nuestro periódico...",
    content: {
      masthead: "LOVE IN OUR TIMES",
      issueLine: "Vol. I • No. 12 • Edición Especial de Diciembre • Guayaquil, Ecuador",
      motto: "“All the Love That’s Fit to Print”",
      pages: [
        {
          tabLabel: "Pág. 1 • Portada",
          section: "SOCIEDAD & ÚLTIMA HORA",
          headline: "ÚLTIMA HORA: MISTERIOSA INTRUSA SE INFILTRA EN EL TELÉFONO DEL EDITOR Y DEJA LA MEJOR SELFIE DEL MES",
          img: "assets/dia12_foto1.jpg",
          body: "Fuentes cercanas al dispositivo móvil confirman que, aprovechando un breve descuido en medio de una salida, la sospechosa tomó el control de la cámara frontal para dejar una captura espontánea guardada directamente en el carrete de fotos. Lejos de reportar el incidente, el propietario del celular declaró la imagen como archivo protegido de alto valor sentimental y principal motivo de sonrisa cada vez que abre su galería.",
          briefs: {
            title: "Breves del Día",
            weather: "100% probabilidad de abrazos al vernos.",
            stat: "Ella mantiene un 99% de efectividad teniendo la razón (el 1% restante sigue en revisión editorial)."
          }
        },
        {
          tabLabel: "Pág. 2 • Deportes",
          section: "SECCIÓN DEPORTES — CRÓNICA DESDE LA CANCHA",
          headline: "DEBUT CON GARRA EN LA ESPOL: APLAUDEN SU GRAN ACTUACIÓN EN SU PRIMER TORNEO OFICIAL DE TENIS",
          img: "assets/dia12_foto2.jpg",
          body: "Guayaquil. En una jornada marcada por la emoción de su estreno competitivo, la tenista dejó una gran impresión en el campeonato disputado en las canchas de la ESPOL. Aunque el marcador no jugó a su favor en esta ocasión, los cronistas presentes destacan su entrega, buenos golpes y temple para sobreponerse a los nervios naturales de jugar su primer partido oficial. Desde el borde de la cancha, su hincha número uno —presente durante todo el encuentro— emitió un veredicto unánime: jugó a un nivel altísimo y este debut es apenas el calentamiento para todas las victorias en camino."
        },
        {
          tabLabel: "Pág. 3 • Tech",
          section: "CIENCIA, TECNOLOGÍA & ESTILO DE VIDA",
          headline: "EXCLUSIVA TECH: EXPERTA REALIZA RIGUROSA AUDITORÍA DE SU NUEVO SMARTWATCH DEPORTIVO EN PLENO ALMUERZO",
          img: "assets/dia12_foto3.jpg",
          body: "Cámaras indiscretas captaron el momento exacto en que, con la bandeja de comida aún sobre la mesa, nuestra protagonista dedicó toda su atención a explorar y 'monear' cada pantalla, botón y métrica de su recién adquirido reloj deportivo. El departamento de redacción certifica que, aunque el dispositivo está diseñado para medir pasos y ritmo cardíaco, ningún sensor fue capaz de calcular el nivel de ternura que provocó verla tan concentrada y feliz estrenando su nuevo gadget."
        },
        {
          tabLabel: "Pág. 4 • Contraportada",
          section: "CONTRAPORTADA — HORÓSCOPO & CLASIFICADOS DEL AMOR",
          headline: "EDICIÓN ESPECIAL DE CIERRE",
          horoscopeTitle: "Horóscopo Exclusivo de Diciembre",
          horoscopeBody: "Los astros alineados sobre Guayaquil confirman un cierre de año cargado de sorpresas digitales, cero estrés permitido y éxito asegurado en cada nuevo reto deportivo o académico que te propongas.",
          classifieds: [
            { tag: "SE BUSCA", text: "Compañera oficial para torneos universitarios, almuerzos improvisados y selfies sorpresa en el 2027. Único requisito: seguir siendo tú." },
            { tag: "SE OFRECE", text: "Barra privada en primera fila en cada partido, escucha activa y transporte oficial hacia tus lugares favoritos." },
            { tag: "AVISO DE SUSCRIPCIÓN", text: "Esta edición especial de Love in Our Times no caduca; se renueva automáticamente cada mes contigo." }
          ]
        }
      ]
    }
  },
  {
    day: 13,
    type: "starmap",
    isMilestone: false,
    category: "Mapa Estelar",
    title: "Nuestro Cielo Nocturno",
    previewQuote: "Así brillaban las estrellas el 10 de julio de 2026...",
    content: {
      img: "assets/dia13_mapa_estelar.png",
      dateText: "10 de Julio, 2026",
      coordsText: "2°11'S 79°53'W • Guayaquil, Ecuador",
      dedication: "Bajo este mismo cielo empezó nuestra historia y desde entonces cada noche brilla más bonito contigo."
    }
  },
  {
    day: 14,
    type: "voucher",
    isMilestone: false,
    singleUse: false,
    category: "Vale Ilimitado",
    title: "Noche de Videojuegos",
    previewQuote: "Vale ilimitado para jugar juntos toda la noche...",
    content: {
      voucherTitle: "Vale ilimitado por una NOCHE DE JUGAR VIDEOJUEGOS juntos",
      voucherDesc: "Válido las veces que quieras: elegimos nuestro juego favorito, preparamos algo rico para picar y jugamos hasta cansarnos.",
      whatsappMessage: "¡Hola mi ale! Hoy quiero usar mi Vale Ilimitado del Día 14: ¡Noche de Videojuegos juntos! 🎮❤️"
    }
  },
  {
    day: 15,
    type: "collage",
    isMilestone: false,
    category: "Galería de Recuerdos",
    title: "6 Instantes Juntos",
    previewQuote: "Seis fotografías llenas de risas y momentos...",
    content: {
      images: [
        { src: "assets/dia15_1.jpg", caption: "Momento 1" },
        { src: "assets/dia15_2.jpg", caption: "Momento 2" },
        { src: "assets/dia15_3.jpg", caption: "Momento 3" },
        { src: "assets/dia15_4.jpg", caption: "Momento 4" },
        { src: "assets/dia15_5.jpg", caption: "Momento 5" },
        { src: "assets/dia15_6.jpg", caption: "Momento 6" }
      ],
      body: "Al parecer tenemos un patron cuando nos tomamos fotos. Toca cualquier foto para verla en grande ❤️"
    }
  },
  {
    day: 16,
    type: "list",
    isMilestone: false,
    interactiveChecklist: false,
    category: "Detalles Cotidianos",
    title: "¿Sabías que...",
    previewQuote: "Cinco gestos tuyos que me derriten sin que lo notes...",
    content: {
      subtitle: "¿Sabías que me encantan estos pequeños gestos tuyos?",
      items: [
        "Cuando te pones roja por cualquier situación.",
        "Cuando me abrazas cuando no quieres responder algo íntimo.",
        "Cuando estás con cara de seria y cuando me ves sonríes.",
        "Cuando cambias el celular a tu otra mano para que yo te agarre la manito.",
        "Cuando mientras nos besamos te apegas mucho a mí cuando mis manos andan de traviesas."
      ]
    }
  },
  {
    day: 17,
    type: "kiss_bank",
    isMilestone: false,
    category: "Banco Interactivo",
    title: "Banco de 50 Besos",
    previewQuote: "Tu cuenta exclusiva de besos canjeables...",
    content: {
      initialBalance: 50,
      subtitle: "Administra tu cuenta oficial de besos. Cada movimiento queda registrado en tu historial."
    }
  },
  {
    day: 18,
    type: "invitation",
    isMilestone: true,
    category: "Sorpresa Mayor ⭐",
    title: "⭐ Pase VIP: Cita Especial",
    previewQuote: "Una invitación dorada",
    content: {
      eventName: "Cita para Desextrañarnos",
      lugar: "Iniciará en CityMall",
      fecha: "18 de Diciembre, 2026",
      hora: "A partir de las 12 del mediodía, está abierto a cualquier cambio",
      nota: "Solo trae ganas de pasarla bonito, y de besarme. No olvides que si tienes vales puedes canjearlos.",
      whatsappMessage: "¡Hola amor! Confirmo mi asistencia a nuestra Cita del 18 de Diciembre 🌅✨"
    }
  },
  {
    day: 19,
    type: "video",
    isMilestone: false,
    category: "Video Dedicado",
    title: "Un Video Para Ti",
    previewQuote: "Dale play y sube el volumen...",
    content: {
      youtubeId: DAY19_YOUTUBE_ID,
      dedication: "Un pequeño video guardado especialmente para ti en este diciembre. ❤️"
    }
  },
  {
    day: 20,
    type: "voucher",
    isMilestone: false,
    singleUse: true,
    category: "Vale Especial",
    title: "Favor Atrevido o Reto",
    previewQuote: "Tú pones las reglas (Válido por 1 uso)...",
    content: {
      voucherTitle: "Vale por un favor atrevido o reto (tú pones las reglas)",
      voucherDesc: "Válido por un deseo, favor atrevido o reto personalizado donde tú tienes el control total de las reglas.",
      whatsappMessage: "¡Hola amor! Hoy quiero canjear mi Vale del Día 20: Favor atrevido o reto 😏🔥"
    }
  },
  {
    day: 21,
    type: "list",
    isMilestone: false,
    interactiveChecklist: true,
    category: "Checklist 2027",
    title: "Planes Para Nuestro 2027",
    previewQuote: "Marca los planes que iremos cumpliendo juntos...",
    content: {
      subtitle: "Checklist interactiva para nuestro próximo año (se guarda en tu dispositivo):",
      items: [
        "Charlar contigo en inglés",
        "Subir el cerro de mi ciudadela",
        "Escaparnos a la playa",
        "Pasarnos un juego juntos en persona"
      ]
    }
  },
  {
    day: 22,
    type: "wishbox",
    isMilestone: false,
    category: "Cápsula del Tiempo",
    title: "Buzón de Deseos 2027",
    previewQuote: "Escribe tu deseo o promesa para el nuevo año...",
    content: {
      subtitle: "Escribe aquí un deseo, meta o promesa que quieras guardar en nuestra cápsula del tiempo para el 2027:",
      placeholder: "Escribe aquí lo que deseas que vivamos juntos en el 2027..."
    }
  },
  {
    day: 23,
    type: "photo",
    isMilestone: false,
    category: "Marco Conmemorativo",
    title: "Nuestro Mejor Momento del 2026",
    previewQuote: "Una foto que me derrite cada vez que la veo...",
    content: {
      img: "assets/dia23.jpg",
      caption: "Nuestro Mejor Momento del 2026",
      body: "Cada vez que veo esta foto, me derrito; es que tan bonita te ves abrazándome a la niña que le cuesta dar cariño. Te amooooooooooooooooooooooooooooooooo."
    }
  },
  {
    day: 24,
    type: "letter",
    isMilestone: true,
    category: "Gran Final ⭐",
    title: "⭐ Gran Final: Carta de Nochebuena",
    previewQuote: "¡Feliz Nochebuena! La carta final de nuestro calendario...",
    content: {
      headline: "Gran Final: Carta de Nochebuena",
      salutation: "Mi amada Nao,",
      body: `Llegamos al día 24 y, si miro hacia atrás, todo lo que vivimos este 2026 parece increíble. Quién diría que aquella chica seria que vi por primera vez en el pre de la ESPOL terminaría convirtiéndose en mi persona favorita, en mi compañera de risas, de partidos, de salidas improvisadas y en la dueña de mi corazón.\n\nDesde aquella tarde del 10 de julio pintando cuadros sin que sospecharas nada, hasta cada abrazo, cada mirada y cada momento compartido en estos meses, has hecho que mi año sea infinitamente más bonito. Admiro tu disciplina, tu ternura y esa forma tan tuya de hacerme sentir en paz cuando estamos juntos.\n\nGracias por perdonar mis errores, por quedarte, por dejarme quererte y por ser exactamente como eres. Que esta Nochebuena esté llena de alegría para ti y tu familia. Este calendario termina hoy, pero nuestra historia apenas empieza a escribir sus mejores capítulos para el 2027.TE AMO❤️`,
      signature: "Feliz Navidad 2026 • Por muchos diciembres más juntos ❤️🎄"
    }
  }
];

// Mantener referencia global
window.ADVENT_DATA = ADVENT_DATA;
window.ADVENT_CONFIG = {
  WHATSAPP_NUMBER,
  START_RELATIONSHIP_DATE,
  DAY2_YOUTUBE_ID,
  DAY19_YOUTUBE_ID
};