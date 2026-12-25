/* ============================================================================
   CONFIG.JS: THE ONLY FILE YOU NEED TO EDIT
   ============================================================================
   Quick rules
   - Text goes between "quotes". Keep the commas at the end of each line.
     To use a double quote inside a text, write \" instead of ".
   - Write {her} or {him} anywhere and it becomes the names set below.
   - Images: copy the file into /assets and write its path, for example
         image: "assets/photos/us-beach.jpg"
     Leave "" and a built-in illustration is shown. A wrong path never shows a
     broken image: the illustration stays, and the admin panel lists the path.
   - File names are case-sensitive on GitHub: Photo.JPG is not photo.jpg.
   - Open the admin panel (add #/admin to the address) for a checklist of
     what is still missing.
   ========================================================================== */

window.ADVENTURE = {

  /* ---------- 1. PEOPLE ------------------------------------------------- */
  people: {
    her: "amor",            // her name or nickname
    him: "tu novio"         // how you appear in the texts
  },

  /* ---------- OPENING TIME ----------------------------------------------
     Before this moment every page shows a countdown. -06:00 is Monterrey time.
     at: "" opens the site right away. To test it earlier on your own phone,
     add #/admin to the address and tap "Open early on this device". */
  opening: {
    at: "2026-12-25T13:00:00-06:00",
    image: "assets/snoopy/espera.jpg",
    title: "Todavía no, princesa",
    message: "Tu sorpresa se abre mañana, 25 de diciembre, a la 1:00 p.m.",
    messageToday: "Tu sorpresa se abre hoy a la 1:00 p.m. Ya casi.",
    note: "Guarda bien este código: lo vas a necesitar para entrar."
  },

  /* ---------- 2. HOME PAGE ---------------------------------------------- */
  home: {
    // First screen: phones only allow music after a touch, so she opens this.
    cover: { image: "assets/snoopy/soplando-velas.jpg", text: "Hay algo para ti, princesa.", button: "Toca para abrir" },
    title: "Snoopy's and you in the little Gift Adventure",
    greeting: "Hola, corazón,",
    message:
      "Hoy es un día especial, no porque sea Navidad, sino porque es tu cumpleaños número 23 (más viejita que yo). " +
      "Y por eso hoy quise hacerte un detalle especial: como ya eres una adulta, vas a tener que llevar a cabo " +
      "una aventura para conseguir todos tus regalos de cumpleaños. AAARE YOU READYYYYYY???",
    startButton: "START OUR ADVENTURE",
    continueButton: "Continuar la aventura",
    image: "assets/snoopy/lucecitas.jpg"
  },

  /* ---------- 3. ARTWORK SHOWN WHEN SHE FINISHES A CHAPTER --------------- */
  // A chapter can have its own: add celebrationImage: "..." inside it.
  celebrationImage: "assets/snoopy/fiesta-champagne.jpg",

  /* ---------- 4. DASHBOARD ---------------------------------------------- */
  map: {
    title: "Nuestro mapa de hoy",
    intro: "Son 4 capítulos del día de hoy, cada uno con su detalle incluido. Tienes que sacar a la mujer inteligente y competitiva que tienes dentro de ti (tal vez, muuuy adentro de ti).",
    background: "assets/snoopy/fondo-nieve.jpg",
    finished: "Encontraste todo lo que había escondido. La carta es tuya para siempre."
  },

  /* ---------- 5. THE FOUR CHAPTERS ----------------------------------------
     Every chapter has:
       theme       "cinema" | "flowers" | "arcade" | "stars"  (its look)
       title       shown on the card and inside the chapter
       teaser      shown on the card even while LOCKED, so no spoilers here
       intro       shown when she opens the chapter
       image       optional illustration for the card
       music       optional song that loops during the whole chapter
       startCode   optional. If you write a word here, she needs it to begin.
                   Use it so she can't rush ahead, e.g. tell her the word when
                   you leave the cinema. "" = no code needed.
       letter      a letter she earns. The letters help with the last password.
       challenges  a list. Add, remove, reorder or copy blocks freely.
       celebration what is said when she finishes
       gift        the reward (see the notes in chapter 2)
       recap       the line and photo used in the chapter 4 recap

     CHALLENGE TYPES (any type works in any chapter)
       quiz           questions with options, optional image or emoji clues
       flashlight     find hidden objects in the dark
       thisOrThat     choose between two; there is no wrong answer
       match          pair photographs with captions
       together       do something in real life, with an optional timer
       code           type a secret word
       arcade         catch-the-hearts mini-game
       versus         scoreboard for a real competition (Mario Kart...)
       recap          looks back at the finished chapters
       constellation  join the stars to draw a heart
     The README has a copy-and-paste example of each.
     --------------------------------------------------------------------- */
  chapters: [

    /* ===== CHAPTER 1 ==================================================== */
    {
      theme: "flowers",
      music: "assets/audio/sims.m4a",
      title: "Flower Power",
      teaser: "Retos para dos, preguntas peligrosas y un jardín que crece contigo.",
      intro: "En este capítulo te ayuda tu pareja. Cada reto que completen hará florecer una parte de nuestro jardín.",
      image: "assets/snoopy/capitulo-flores.jpg",
      celebrationImage: "assets/snoopy/fiesta-flores.jpg",
      startCode: "",
      letter: "A",

      challenges: [
        {
          type: "thisOrThat",
          title: "¿Quién de los dos?",
          instructions: "Cerremos los ojos. Al terminar la cuenta, hay que señalar al culpable al mismo tiempo.",
          countdown: 3,                   // seconds; 0 = no countdown
          sound: "gato",                  // plays when someone is chosen (see section 8)
          rounds: [
            { question: "¿Quién tarda más en elegir qué comer?", options: ["Laurita", "{him}"], reaction: "Queda registrado oficialmente." },
            { question: "¿Quién se duerme primero viendo una película?", options: ["Laurita", "{him}"], reaction: "Lo vamos a comprobar muy pronto." },
            { question: "¿Quién canta más fuerte en el carro?", options: ["Laurita", "{him}"], reaction: "Y nadie le va a pedir que pare." },
            // onlyAnswer: the other option can't win. Each try makes this one grow
            // until it covers the whole screen.
            { question: "¿Quién se ha echado más pedos hoy?", options: ["Laurita", "{him}"], onlyAnswer: "Laurita", wrongSound: "pedo", reaction: "Caso cerrado. El jurado fue unánime." }
          ]
        },
        {
          type: "match",
          title: "Cada foto con su historia",
          instructions: "Toca una foto y después la frase que le corresponde.",
          // image: your photo. art: the drawing used while image is "".
          pairs: [
            { image: "assets/snoopy/carrito.jpg", art: "coffee",  text: "Así empezó nuestro día" },
            { image: "assets/snoopy/tomando-coca.jpg", art: "popcorn", text: "Lo que se acaba antes de los avances" },
            { image: "assets/snoopy/explorador.jpg", art: "paw",     text: "Quien nos guía en esta aventura" },
            { image: "assets/snoopy/enamorado.jpg", art: "heart",   text: "Lo que siento cuando te ríes" }
          ],
          success: "Todas en su lugar."
        },
        {
          type: "code",
          title: "La palabra secreta",
          instructions: "Tenemos forma de copa, venimos en todos los colores y en Holanda hay campos enteros llenos de nosotros. ¿Qué flores somos?",
          answer: ["TULIPANES", "TULIPAN"],   // capitals and accents don't matter
          hints: ["Tiene nueve letras.", "Empieza con TULI…"],
          success: "Tulipanes. El jardín está completo."
        }
      ],

      celebration: "Tu jardín floreció entero. Y hay flores que no necesitan agua.",

      gift: {
        style: "gift",
        wrapped: "Este regalo huele a primavera.",
        name: "¡Es sorpresa!",
        message: "Sigue la pista para descubrir qué es.",
        photo: "assets/snoopy/tulipanes.jpg",
        clue: "Pregúntame qué tienes escondido en la cajuela.",
        qr: null                          // or { url: "...", caption: "...", linkLabel: "..." }
      },
      recap: { text: "Hiciste florecer un jardín completo.", photo: "assets/snoopy/girasol.jpg" }
    },

    /* ===== CHAPTER 2 ==================================================== */
    {
      theme: "cinema",
      music: "assets/audio/suspenso.m4a",
      title: "Movie Time",
      teaser: "Una función especial, una selva a oscuras y un boleto con tu nombre.",
      intro: "Toda gran aventura empieza con las luces apagadas. Supera tres pruebas de cine y el boleto será tuyo.",
      image: "assets/snoopy/capitulo-cine.jpg",
      celebrationImage: "assets/snoopy/fiesta-champagne.jpg",
      startCode: "",
      letter: "M",

      challenges: [
        {
          type: "quiz",
          title: "Adivina la película",
          instructions: "Cada tira de película esconde el nombre. Son fáciles porque sé que no eres la mayor cineasta, pero lo bueno es que tienes un novio con cultura :)",
          sounds: { good: "yayy", bad: "pedo" },   // see section 8
          questions: [
            {
              // clues: emoji, or image paths such as "assets/photos/scene1.jpg"
              clues: ["🏠", "🎈", "👴"],
              question: "¿Qué película es?",
              options: ["Ratatouille", "Up", "Coco"],
              answer: "Up",                       // must match an option exactly
              success: "Correcto. Una casa, mil globos y muchas lágrimas."
            },
            {
              clues: ["🚢", "🧊", "🎻"],
              question: "¿Y esta?",
              options: ["Titanic", "Moana", "Piratas del Caribe"],
              answer: "Titanic",
              success: "Esa misma. Y sí, cabían los dos en la puerta."
            },
            {
              clues: ["👨‍🍳", "🐀", "🍲"],
              question: "La última tira:",
              options: ["Shrek", "Buscando a Nemo", "Ratatouille"],
              answer: "Ratatouille",
              success: "¡Exacto! Ya hasta dio hambre."
            }
          ]
        },
        {
          type: "flashlight",
          title: "Perdidos en la selva",
          image: "assets/snoopy/selva.jpg",
          instructions: "Se fue la luz en plena expedición. Mueve la linterna con el dedo y toca los cinco objetos escondidos.",
          // icon: compass, key, map, film, ticket, camera, popcorn, star,
          //       heart, paw, flower, moon, coffee, pad, trophy, clapper
          items: [
            { icon: "compass", name: "Brújula" },
            { icon: "key",     name: "Llave" },
            { icon: "map",     name: "Mapa" },
            { icon: "film",    name: "Película" },
            { icon: "ticket",  name: "Boleto" }
          ],
          success: "Encontraste todo. ¿Ya te vas dando cuenta de cuál película es?"
        },
        {
          type: "quiz",
          title: "Antes de la función",
          instructions: "Tres preguntas rápidas y se abre la sala.",
          sounds: { good: "yayy", bad: "pedo" },
          questions: [
            {
              question: "¿Qué grita el director para empezar a grabar?",
              options: ["¡Corte!", "¡Acción!", "¡Palomitas!"],
              answer: "¡Acción!",
              success: "¡Acción! Ya tienes trabajo en el set."
            },
            {
              question: "¿Cómo se llama la tablilla que hace «clac» antes de cada toma?",
              options: ["Claqueta", "Maqueta", "Croqueta"],
              answer: "Claqueta",
              success: "Claqueta. La croqueta se come."
            },
            {
              // answer: "any" accepts every option. Good for sweet questions.
              // Swap this one for something about movies you have seen together.
              question: "¿Cuál es el mejor lugar de toda la sala?",
              options: ["Hasta atrás", "Justo en medio", "A tu lado"],
              answer: "any",
              success: "El mío es a tu lado, toque la fila que toque."
            }
          ]
        }
      ],

      celebration: "¡Lo lograste! Me parece que alguien está capacitada para ver La La Land 😈",

      gift: {
        style: "ticket",                  // "ticket" = cinema ticket with QR, "gift" = present
        wrapped: "Hay algo dentro de este sobre de taquilla.",
        name: "Jumanji",
        message: "Vale por una película, unas palomitas grandes y mi mano durante toda la función.",
        photo: "",                        // e.g. "assets/gifts/ticket.jpg"
        clue: "",                         // optional: where to find the physical gift
        ticket: { place: "Punto Valle VIP", date: "25 de diciembre, 4:20 PM", seat: "Sala 7, fila B, butacas 3 y 4" },
        qr: {
          // Where the QR code goes. Replace with any https:// address.
          // "#/secret/..." opens one of the hidden messages in section 7.
          url: "#/secret/boleto",
          caption: "Este código guarda un mensaje",
          linkLabel: "Abrir el mensaje"
        }
      },
      recap: { text: "Encontraste el camino en plena selva, a oscuras.", photo: "assets/snoopy/capitulo-cine.jpg" }
    },

    /* ===== CHAPTER 3 ======================================================
       Not decided yet? Change the challenges, texts and gift here and nothing
       else in the site needs to be touched. */
    {
      theme: "arcade",
      music: "assets/audio/wii.m4a",
      title: "Player Two",
      teaser: "Se busca segundo jugador. Experiencia requerida: hacer trampa con estilo.",
      intro: "Toda buena partida necesita la compañía de un player two, como en el It Takes Two. La mía siempre has sido tú.",
      image: "assets/snoopy/capitulo-videojuegos.jpg",
      celebrationImage: "assets/snoopy/fiesta-musica.jpg",
      startCode: "",
      letter: "O",

      challenges: [
        {
          type: "arcade",
          title: "Lluvia de corazones",
          instructions: "Mueve la canasta y atrapa los corazones. Cuidado con las nubes.",
          goal: 12,                       // hearts needed to win
          lives: 3,
          success: "Doce corazones. El mío ya lo tenías."
        },
        {
          type: "versus",
          title: "La gran carrera",
          instructions: "Tomen los controles. Gana quien llegue primero a dos victorias.",
          game: "Mario Kart",
          image: "assets/snoopy/mario.jpg",
          players: ["Laurita", "{him}"],
          winsNeeded: 2,
          prediction: "Antes de empezar, ¿quién va a ganar?",
          winMessages: ["Victoria para ti, mi amor. Ni yo me lo esperaba, la verdad.", "Ganó {him}, pero solo porque se distrajeron viéndose."]
        },
        {
          type: "versus",
          title: "El duelo de mesa",
          instructions: "Dejen los controles y saquen el Piles. Es una sola partida: quien la gane se lleva la gloria.",
          game: "Piles",
          image: "assets/snoopy/mesa.jpg",
          players: ["Laurita", "{him}"],
          winsNeeded: 1,
          prediction: "Antes de empezar, ¿quién va a ganar?",
          winMessages: ["Victoria para ti, princesa. Exijo la revancha.", "Ganó {him}. Hay que disfrutarlo, porque no pasa seguido."]
        }
      ],

      celebration: "Partida terminada. Desbloqueaste el modo de juego que más me gusta: juntos.",

      gift: {
        style: "gift",
        wrapped: "Este cofre tiene tu nombre en la tapa.",
        name: "¡Es sorpresa!",
        message: "Porque contigo hasta perder es divertido.",
        photo: "assets/snoopy/viendo-celular.jpg",
        clue: "Cierra los ojos y extiende las manos.",
        qr: null
      },
      recap: { text: "Demostraste quién manda con el control en la mano.", photo: "assets/snoopy/capitulo-videojuegos.jpg" }
    },

    /* ===== CHAPTER 4 ==================================================== */
    {
      theme: "stars",
      title: "The Last Surprise",
      teaser: "Un sobre sellado que solo se abre cuando ya salieron las estrellas.",
      intro: "Llegaste a la última página de hoy. Antes de abrirla, miremos un momento hacia atrás.",
      image: "assets/snoopy/capitulo-pijama.jpg",
      celebrationImage: "assets/snoopy/fiesta-corazon.jpg",
      startCode: "",
      letter: "",                         // "" shows "?": this is the letter she must guess

      challenges: [
        {
          type: "recap",
          title: "Lo que vivimos hoy",
          instructions: "Tres capítulos, tres memorias nuevas.",
          button: "Seguir hacia la última puerta"
        },
        {
          type: "constellation",
          title: "Une las estrellas",
          instructions: "Toca las estrellas en orden, empezando por la uno.",
          success: "Esta constelación no sale en los mapas o el Waze. Es solo para ti."
        },
        {
          type: "code",
          title: "La contraseña final",
          instructions: "Junta las letras que ganaste. Falta una, pero ya sabes cuál es la palabra.",
          answer: "AMOR",
          showLetters: true,              // shows the letters she has earned
          hints: ["Son cuatro letras.", "Es lo que mereces más que nadie en esta vida."],
          success: "Siempre fue esa."
        }
      ],

      celebration: "Abriste la última puerta. Queda un regalo y algo que quiero decirte.",

      gift: {
        style: "gift",
        wrapped: "El último de hoy. Ábrelo despacio.",
        name: "LEGO de Snoopy",
        message: "Lo guardé para el final porque quería ver tu cara al abrirlo.",
        photo: "assets/snoopy/casita.jpg",
        clue: "Mira a tu alrededor. Fue nuestro acompañante toda la aventura.",
        qr: null
      },
      recap: { text: "", photo: "" }
    }
  ],

  /* ---------- OPTIONAL SIDE QUEST -----------------------------------------
     Works like a chapter but it isn't needed to finish. It shows up on the map
     when chapter "after" is completed and closes when chapter "before" begins.
     If she finishes it, the coupon stays on the map. sideQuest: null removes it. */
  sideQuest: {
    after: 2,
    before: 3,
    theme: "snack",
    title: "Antojo desbloqueado",
    teaser: "Es opcional, pero trae premio. Se cierra en cuanto empieces el capítulo 3.",
    intro: "Una buena aventurera no juega con el estómago vacío. Son dos retos rápidos y el premio se come.",
    image: "assets/snoopy/mision-antojo.jpg",
    celebrationImage: "assets/snoopy/fiesta-regalo.jpg",
    music: "assets/audio/navidad.m4a",
    startCode: "",
    letter: "",
    challenges: [
      {
        type: "thisOrThat",
        title: "Decisiones difíciles",
        instructions: "Aquí no hay respuesta incorrecta, pero todo queda registrado.",
        countdown: 0,
        rounds: [
          { question: "¿Qué pide tu antojo hoy?", options: ["Algo dulce", "Algo salado"], reaction: "Anotado. El estómago manda." },
          { question: "¿Cómo se come mejor?", options: ["Compartiendo", "Cada quien lo suyo"], reaction: "Lo voy a recordar cuando pida papas." },
          { question: "¿Queda espacio para el postre?", options: ["Siempre", "Obviamente"], reaction: "Esa es la actitud." }
        ]
      },
      {
        type: "code",
        title: "El antojo secreto",
        instructions: "Soy frío, me sirves a tu gusto y SIEMPRE tengo que tener oreo y nuez. ¿Qué soy?",
        answer: ["YOGUFRUT", "YOGURT", "YOGUR", "YOGHURT", "HELADO", "YOGURT HELADO", "HELADO DE YOGURT", "FROZEN YOGURT", "NIEVE"],
        hints: ["Te gusta muchísimo.", "Empieza con YOGU…"],
        success: "¡Eso! Ya casi lo estás saboreando."
      }
    ],
    celebration: "Misión cumplida. Tu estómago también merecía un regalo.",
    gift: {
      style: "ticket",
      wrapped: "Este sobre huele a comida.",
      name: "Vale por un antojo",
      message: "Una comida donde tú quieras y/o un helado de Yogufrut. Tú eliges, yo invito.",
      photo: "",
      clue: "",
      ticket: { heading: "Cupón para dos", rows: [["Lugar", "Punto Valle"], ["Elige", "Tú"], ["Invita", "{him}"]] },
      qr: null,
      // Names taken from the Punto Valle website on December 25, 2026.
      directory: {
        title: "¿Dónde se te antoja?",
        groups: [
          { name: "Para comer", places: ["Divina Carne", "Holsteins", "Quincy", "Terrae Trattoria Regia", "The Cheesecake Factory", "Wingstop"] },
          { name: "Helados, café y postres", places: ["Yogufrut", "Amorino", "Gong Cha", "Moonwalk Cookies", "Nespresso", "Panem", "Santa Clara", "Starbucks Reserve", "Vanilla Sky"] }
        ],
        favorite: "Yogufrut",
        url: "https://puntovalle.com/directorio",
        linkLabel: "Ver el directorio completo"
      }
    }
  },

  /* ---------- 6. ENDING AND LOVE LETTER ----------------------------------- */
  ending: {
    headline: "Adventure completed. But the best part of my story will always be you.",
    openButton: "Abrir la carta",
    art: "assets/snoopy/corazon-gigante.png",   // inside the heart of stars
    photo: "assets/snoopy/atardecer.jpg",
    photoCaption: "Tú y yo",
    letterGreeting: "Para ti, princesa:",
    letter: [                             // one line = one paragraph
      "Hoy te hice buscar cosas en la oscuridad, adivinar palabras y jugar con mi corazón (corazones). La verdad es que solo quería una excusa para pasar tooodo el día contigo.",
      "Los regalos se pueden envolver (y se batalla para envolver). Lo que siento cuando te veo reír, no. Por eso quise dártelo así, en pedacitos, a lo largo de un día que fuera solo nuestro.",
      "Gracias por jugar, por tu paciencia y por hacer que lo cotidiano se sienta como nuevo y refrescante.",
      "Espero poder seguirte acompañando en tus cumpleaños, tus risas, lamentos y todo lo que involucra estar contigo. Gracias por ser tú."
    ],
    signature: "Feliz cumpleaños, princesa.\nCon todo mi cariño y amor, {him}.",   // \n = new line
    photos: ["assets/snoopy/noche.jpg", "assets/snoopy/paisaje.jpg", "assets/snoopy/carta.jpg"]
  },

  /* ---------- 7. HIDDEN MESSAGES FOR QR CODES -----------------------------
     Each one gets its own page at  #/secret/NAME
     Print its QR from the admin panel and hide it wherever you like. */
  secrets: {
    boleto: {
      title: "Admite a dos",
      message: "Si estás leyendo esto, ya casi es hora del cine. Guarda tu celular, elige tus palomitas y dame un beso.",
      image: "assets/snoopy/tomando-coca.jpg"
    },
    pista: {
      title: "Encontraste una pista",
      message: "Vas por buen camino. Dale un abrazo a {him} para recibir la siguiente.",
      image: ""
    }
  },

  /* ---------- 8. SOUND ---------------------------------------------------- */
  audio: {
    startEnabled: true,                   // she can always switch it with the speaker button
    volume: 0.35,                         // music, 0 to 1 (iPhones ignore it and use the side buttons)
    // Song that loops on each screen. "" = silence.
    music: {
      home: "assets/audio/navidad.m4a",
      map: "assets/audio/navidad.m4a",
      celebrate: "assets/audio/bailando.m4a",
      gift: "assets/audio/bailando.m4a",
      ending: "assets/audio/diamond.m4a"
    },
    // Short sounds. Use the name on the left in sound: or sounds: of a challenge.
    clips: {
      pedo: "assets/audio/pedo.m4a",
      yayy: "assets/audio/yayy.m4a",
      gato: "assets/audio/gato.m4a"
    }
  },

  /* ---------- 9. ADVANCED ------------------------------------------------- */
  // Progress is stored in the phone under this name. Changing it starts
  // everyone from zero.
  storageKey: "little-gift-adventure-v2"
};
