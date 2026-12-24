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
    him: "tu novio"         // your name
  },

  /* ---------- 2. HOME PAGE ---------------------------------------------- */
  home: {
    title: "Snoopy's Little Gift Adventure",
    greeting: "Hola, {her}.",
    message:
      "Hoy no es un día cualquiera. He preparado una pequeña aventura para ti. " +
      "Hay sorpresas escondidas, algunas misiones que completar y regalos " +
      "esperando a ser descubiertos. ¿Estás lista para comenzar?",
    startButton: "START OUR ADVENTURE",
    continueButton: "Continuar la aventura",
    image: ""               // e.g. "assets/snoopy/hero.png"
  },

  /* ---------- 3. ARTWORK SHOWN WHEN SHE FINISHES A CHAPTER --------------- */
  celebrationImage: "",     // e.g. "assets/snoopy/celebrate.png"

  /* ---------- 4. DASHBOARD ---------------------------------------------- */
  map: {
    title: "Nuestro mapa de hoy",
    intro: "Cuatro capítulos, un solo día. Cada uno guarda una sorpresa y una letra.",
    finished: "Encontraste todo lo que había escondido. La carta es tuya para siempre."
  },

  /* ---------- 5. THE FOUR CHAPTERS ----------------------------------------
     Every chapter has:
       theme       "cinema" | "flowers" | "arcade" | "stars"  (its look)
       title       shown on the card and inside the chapter
       teaser      shown on the card even while LOCKED, so no spoilers here
       intro       shown when she opens the chapter
       image       optional illustration for the card
       startCode   optional. If you write a word here, she needs it to begin.
                   Use it so she can't rush ahead, e.g. tell her the word when
                   you leave the cinema. "" = no code needed.
       letter      a letter she earns. The letters help with the last password.
       challenges  a list. Add, remove, reorder or copy blocks freely.
       celebration what is said when she finishes
       gift        the reward (see the notes in chapter 1)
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
      theme: "cinema",
      title: "Movie Time",
      teaser: "Una función especial, una selva a oscuras y un boleto con tu nombre.",
      intro: "Toda gran aventura empieza con las luces apagadas. Supera tres pruebas de cine y el boleto será tuyo.",
      image: "",
      startCode: "",
      letter: "A",

      challenges: [
        {
          type: "quiz",
          title: "Adivina la película",
          instructions: "Cada tira de película esconde un título. ¿Cuál es?",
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
          success: "Encontraste todo. La expedición puede continuar."
        },
        {
          type: "quiz",
          title: "Antes de la función",
          instructions: "Tres preguntas rápidas y se abre la sala.",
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

      celebration: "Sobreviviste a la selva y al examen de cine. Tu lugar está reservado.",

      gift: {
        style: "ticket",                  // "ticket" = cinema ticket with QR, "gift" = present
        wrapped: "Hay algo dentro de este sobre de taquilla.",
        name: "Jumanji",
        message: "Vale por una película, unas palomitas grandes y mi mano durante toda la función.",
        photo: "",                        // e.g. "assets/gifts/ticket.jpg"
        clue: "",                         // optional: where to find the physical gift
        ticket: { place: "Punto Valle", date: "Hoy", seat: "Junto a mí" },
        qr: {
          // Where the QR code goes. Replace with any https:// address.
          // "#/secret/..." opens one of the hidden messages in section 7.
          url: "#/secret/boleto",
          caption: "Este código guarda un mensaje",
          linkLabel: "Abrir el mensaje"
        }
      },
      recap: { text: "Encontraste el camino en plena selva, a oscuras.", photo: "" }
    },

    /* ===== CHAPTER 2 ==================================================== */
    {
      theme: "flowers",
      title: "Flower Power",
      teaser: "Retos para dos, preguntas peligrosas y un jardín que crece contigo.",
      intro: "Este capítulo se juega en pareja. Cada reto que completen hará florecer una parte del jardín.",
      image: "",
      startCode: "",
      letter: "M",

      challenges: [
        {
          type: "thisOrThat",
          title: "¿Quién de los dos?",
          instructions: "Cierren los ojos. Al terminar la cuenta, señalen al culpable al mismo tiempo.",
          countdown: 3,                   // seconds; 0 = no countdown
          rounds: [
            { question: "¿Quién tarda más en elegir qué comer?", options: ["{her}", "{him}"], reaction: "Queda registrado oficialmente." },
            { question: "¿Quién se duerme primero viendo una película?", options: ["{her}", "{him}"], reaction: "Lo vamos a comprobar muy pronto." },
            { question: "¿Quién canta más fuerte en el coche?", options: ["{her}", "{him}"], reaction: "Y nadie le va a pedir que pare." },
            { question: "¿Quién dio el mejor abrazo de hoy?", options: ["{her}", "{him}"], reaction: "Se aceptan revanchas." }
          ]
        },
        {
          type: "match",
          title: "Cada foto con su historia",
          instructions: "Toca una foto y después la frase que le corresponde.",
          // image: your photo. art: the drawing used while image is "".
          pairs: [
            { image: "", art: "coffee",  text: "Así empezó nuestro día" },
            { image: "", art: "popcorn", text: "Lo que se acaba antes de los avances" },
            { image: "", art: "paw",     text: "Quien nos guía en esta aventura" },
            { image: "", art: "heart",   text: "Lo que siento cuando te ríes" }
          ],
          success: "Todas en su lugar."
        },
        {
          type: "together",
          title: "Quince segundos de fama",
          instructions: "Pongan su canción favorita y graben un video bailando. No se vale parar antes de que termine el tiempo.",
          icon: "camera",
          timer: 15,                      // seconds; 0 = no timer
          doneButton: "¡Lo logramos!"
        },
        {
          type: "code",
          title: "La palabra secreta",
          instructions: "Tengo muchos pétalos, soy muy alta y todo el día miro al sol. ¿Qué flor soy?",
          answer: "GIRASOL",              // capitals and accents don't matter
          hints: ["Tiene siete letras.", "Empieza con GIRA…"],
          success: "Girasol. El jardín está completo."
        }
      ],

      celebration: "Tu jardín floreció entero. Y hay flores que no necesitan agua.",

      gift: {
        style: "gift",
        wrapped: "Este regalo huele a primavera.",
        name: "Set de flores LEGO",
        message: "Flores que no se marchitan, para armar juntos pieza por pieza.",
        photo: "",
        clue: "Pregúntame qué traigo escondido en la mochila.",
        qr: null                          // or { url: "...", caption: "...", linkLabel: "..." }
      },
      recap: { text: "Hiciste florecer un jardín completo.", photo: "" }
    },

    /* ===== CHAPTER 3 ======================================================
       Not decided yet? Change the challenges, texts and gift here and nothing
       else in the site needs to be touched. */
    {
      theme: "arcade",
      title: "Player Two",
      teaser: "Se busca segundo jugador. Experiencia requerida: hacer trampa con estilo.",
      intro: "Toda buena partida necesita un player two. La mía siempre has sido tú.",
      image: "",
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
          players: ["{her}", "{him}"],
          winsNeeded: 2,
          prediction: "Antes de empezar, ¿quién va a ganar?",
          winMessages: ["Victoria para {her}. Era de esperarse.", "Ganó {him}, pero solo porque se distrajeron viéndose."]
        },
        {
          type: "together",
          title: "Bonus cooperativo",
          instructions: "Abrazo de equipo. Si alguien se suelta antes de tiempo, se reinicia el nivel.",
          icon: "heart",
          timer: 20,
          doneButton: "Nivel superado"
        }
      ],

      celebration: "Partida terminada. Desbloqueaste el mejor modo de juego: cooperativo.",

      gift: {
        style: "gift",
        wrapped: "Este cofre tiene tu nombre en la tapa.",
        name: "Tu regalo sorpresa",       // <-- write the real gift here
        message: "Porque contigo hasta perder es divertido.",
        photo: "",
        clue: "Cierra los ojos y extiende las manos.",
        qr: null
      },
      recap: { text: "Demostraste quién manda con el control en la mano.", photo: "" }
    },

    /* ===== CHAPTER 4 ==================================================== */
    {
      theme: "stars",
      title: "The Last Surprise",
      teaser: "Un sobre sellado que solo se abre cuando ya salieron las estrellas.",
      intro: "Llegaste a la última página de hoy. Antes de abrirla, miremos un momento hacia atrás.",
      image: "",
      startCode: "",
      letter: "",                         // "" shows "?": this is the letter she must guess

      challenges: [
        {
          type: "recap",
          title: "Lo que vivimos hoy",
          instructions: "Tres capítulos, tres recuerdos nuevos.",
          button: "Seguir hacia la última puerta"
        },
        {
          type: "constellation",
          title: "Une las estrellas",
          instructions: "Toca las estrellas en orden, empezando por la uno.",
          success: "Esta constelación no sale en los mapas. La hice para ti."
        },
        {
          type: "code",
          title: "La contraseña final",
          instructions: "Junta las letras que ganaste. Falta una, pero ya sabes cuál es la palabra.",
          answer: "AMOR",
          showLetters: true,              // shows the letters she has earned
          hints: ["Son cuatro letras.", "Es lo que siento por ti."],
          success: "Siempre fue esa."
        }
      ],

      celebration: "Abriste la última puerta. Queda un regalo y algo que quiero decirte.",

      gift: {
        style: "gift",
        wrapped: "El último de hoy. Ábrelo despacio.",
        name: "La última sorpresa",       // <-- write the real gift here
        message: "Lo guardé para el final porque quería ver tu cara al abrirlo.",
        photo: "",
        clue: "Mira a tu alrededor. Está más cerca de lo que crees.",
        qr: null
      },
      recap: { text: "", photo: "" }
    }
  ],

  /* ---------- 6. ENDING AND LOVE LETTER ----------------------------------- */
  ending: {
    headline: "Adventure completed. But the best part of my story will always be you.",
    openButton: "Abrir la carta",
    photo: "",                            // e.g. "assets/photos/us.jpg"
    photoCaption: "Tú y yo",
    letterGreeting: "Para ti, {her}:",
    letter: [                             // one line = one paragraph
      "Hoy te hice buscar objetos en la oscuridad, adivinar palabras y perseguir corazones. La verdad es que solo quería una excusa para pasar el día entero contigo.",
      "Los regalos se pueden envolver. Lo que siento cuando te veo reír, no. Por eso quise dártelo así, en pedacitos, a lo largo de un día que fuera solo nuestro.",
      "Gracias por jugar, por tu paciencia y por hacer que lo cotidiano se sienta como una aventura.",
      "Que vengan muchos capítulos más."
    ],
    signature: "Con todo mi amor, {him}",
    photos: []                            // extra photos, e.g. ["assets/photos/1.jpg", "assets/photos/2.jpg"]
  },

  /* ---------- 7. HIDDEN MESSAGES FOR QR CODES -----------------------------
     Each one gets its own page at  #/secret/NAME
     Print its QR from the admin panel and hide it wherever you like. */
  secrets: {
    boleto: {
      title: "Admite a dos",
      message: "Si estás leyendo esto, ya casi se apagan las luces. Guarda tu celular, elige tus palomitas y dame la mano.",
      image: ""
    },
    pista: {
      title: "Encontraste una pista",
      message: "Vas por buen camino. Dale un abrazo a {him} para recibir la siguiente.",
      image: ""
    }
  },

  /* ---------- 8. SOUND ---------------------------------------------------- */
  audio: {
    startEnabled: false,                  // she can always switch it with the speaker button
    music: ""                             // optional background song, e.g. "assets/audio/song.mp3"
  },

  /* ---------- 9. ADVANCED ------------------------------------------------- */
  // Progress is stored in the phone under this name. Changing it starts
  // everyone from zero.
  storageKey: "little-gift-adventure-v1"
};
