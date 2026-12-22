/* =====================================================================
   CONTENIDO DEL SITIO  —  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
   =====================================================================
   Cómo editar (sin saber programar):
   • Cambia solo el texto que está entre comillas "así".
   • No borres comas, llaves { } ni corchetes [ ].
   • Textos en dos idiomas:  { "en": "English text", "es": "Texto en español" }
     (si un idioma falta, el sitio muestra el inglés).

   Tipos de trabajo que puedes agregar en cada página:
   1) VIDEO  → pega el link de YouTube o Vimeo tal cual lo copias del navegador.
      { "type": "video", "url": "https://vimeo.com/123456",
        "title": { "en": "...", "es": "..." }, "text": { "en": "...", "es": "..." } }

   2) GALERÍA DE IMÁGENES → pega links de imágenes de ArtStation.
      En ArtStation: clic derecho sobre la imagen → "Copiar dirección de imagen".
      La primera imagen de la lista es la portada.
      { "type": "gallery", "title": {...}, "text": {...},
        "images": [ "https://cdna.artstation.com/....jpg", "..." ] }

   3) STORYBOARD DE SPEAKER DECK → id de la presentación y cantidad de paneles.
      { "type": "storyboard", "speakerdeck": "654bf171...", "panels": 185, ... }

   "client" (opcional) muestra el nombre del cliente o juego en la tarjeta.
   ===================================================================== */

window.SITE = {

  /* ---------- DATOS GENERALES ---------- */
  "name": "Martin Cabrera Pavez",
  "email": "martinex6@gmail.com",
  "location": { "en": "Asunción, Paraguay · Open to remote work (UTC-3)", "es": "Asunción, Paraguay · Disponible para trabajo remoto (UTC-3)" },

  /* REEL PRINCIPAL: para cambiarlo, pega aquí el nuevo link de Vimeo o YouTube */
  "reel": "https://vimeo.com/1148948340",

  /* REDES: deja "" (vacío) para ocultar una red. Para agregar Instagram o TikTok, pega el link. */
  "social": {
    "linkedin":   "https://www.linkedin.com/in/martincabrerapavez/",
    "artstation": "https://martin_cabrera.artstation.com/",
    "youtube":    "https://www.youtube.com/@martinex6",
    "youtube2":   "https://www.youtube.com/@medalofblood5762",
    "vimeo":      "",
    "instagram":  "",
    "tiktok":     ""
  },

  /* CV EN PDF por especialidad. Por ahora desactivados ("" = no se muestra el botón).
     Para activarlos: sube el PDF a la carpeta "cv" y escribe aquí su ruta, por ejemplo
     "cv/Martin_Cabrera_Storyboard_Animation_Artist_CV.pdf" */
  "cv": {
    "storyboard":  "",
    "animation":   "",
    "concept":     "",
    "generalist":  "",
    "lead":        ""
  },

  /* PRESENTACIÓN (página de contacto e inicio) */
  "bio": {
    "en": "Storyboard artist, animator and concept artist with 10+ years in video games and animation. I've worked as Art Director and Lead Artist on multiple projects, leading teams of up to 22 artists, and most recently led the storyboard and production of an animated sci-fi series pilot trailer. Fluent in English, fast and clear communication, and comfortable working remotely with international clients.",
    "es": "Artista de storyboard, animador y concept artist con más de 10 años en videojuegos y animación. Trabajé como Director de Arte y Lead Artist en múltiples proyectos, liderando equipos de hasta 22 artistas, y recientemente lideré el storyboard y la producción del tráiler piloto de una serie animada de ciencia ficción. Inglés fluido, comunicación clara y experiencia trabajando de forma remota con clientes internacionales."
  },
  "bio_fun": {
    "en": "I enjoy heavy metal, spaghetti, video games, economics, and connecting with other artists.",
    "es": "Disfruto del heavy metal, los spaghetti, los videojuegos, la economía y conocer a otros artistas."
  },

  /* LOGOS DE CLIENTES (archivos dentro de assets/img/clients) */
  "clients": [
    { "name": "Paradox Interactive", "logo": "assets/img/clients/paradox.webp" },
    { "name": "Posibillian Tech",    "logo": "assets/img/clients/posibillian.webp" },
    { "name": "Fhacktions",          "logo": "assets/img/clients/fhacktions.webp" },
    { "name": "Cubieverse",          "logo": "assets/img/clients/cubieverse.webp" },
    { "name": "C Prompt Games",      "logo": "assets/img/clients/cprompt.webp" },
    { "name": "Devoted Studios",     "logo": "assets/img/clients/devoted.webp" },
    { "name": "Titanium Toaster",    "logo": "assets/img/clients/titanium.webp" },
    { "name": "Editorial Amanuta",   "logo": "assets/img/clients/amanuta.webp" },
    { "name": "Nueva Americana",     "logo": "assets/img/clients/nueva-americana.webp" },
    { "name": "Pilar",               "logo": "assets/img/clients/pilar.webp" },
    { "name": "Universidad Columbia del Paraguay", "logo": "assets/img/clients/columbia.webp" }
  ],

  /* ---------- PÁGINAS ----------
     "cover": imagen de la tarjeta en la página de inicio.
     "featured": video destacado arriba de la página (opcional). */
  "pages": {

  "animation": {
    "cover": "https://cdnb.artstation.com/p/assets/images/images/024/940/005/large/martin-cabrera-martin-cabrera.jpg",
    "featured": {
      "type": "video",
      "url": "REEL"
    },
    "cv": "animation",
    "items": [
      {
        "type": "video",
        "url": "https://vimeo.com/1155152648",
        "title": {
          "en": "2D VFX Samples",
          "es": "Muestras de VFX 2D"
        },
        "text": {
          "en": "Hand-animated 2D effects: fire, energy, impacts and smoke.",
          "es": "Efectos 2D animados a mano: fuego, energía, impactos y humo."
        }
      },
      {
        "type": "video",
        "url": "https://www.youtube.com/watch?v=KlNRLek5YVY",
        "title": {
          "en": "Castlevania: Symphony of the Night — Fan art",
          "es": "Castlevania: Symphony of the Night — Fan art"
        },
        "text": {
          "en": "Animated illustration of Alucard and the Master Librarian.",
          "es": "Ilustración animada de Alucard y el Maestro Bibliotecario."
        }
      },
      {
        "type": "video",
        "url": "https://www.youtube.com/watch?v=tot3RWCULow",
        "title": {
          "en": "Fhacktions — Story",
          "es": "Fhacktions — Historia"
        },
        "text": {
          "en": "Story video for the mobile game Fhacktions.",
          "es": "Video de historia para el juego móvil Fhacktions."
        },
        "client": "Fhacktions · Posibillian Tech"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Fighters — Cutout animation",
          "es": "Luchadores — Animación cutout"
        },
        "text": {
          "en": "Modular characters built for cutout animation inside Unity. Outfits can be swapped without breaking the base boxing animations.",
          "es": "Personajes modulares diseñados para animación cutout en Unity. La ropa se puede cambiar sin afectar las animaciones base de boxeo."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/089/804/490/large/martin-cabrera-sprite-sheets-sample.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/804/479/original/martin-cabrera-fighter-outfits-concepts1.gif",
          "https://cdna.artstation.com/p/assets/images/images/089/804/482/original/martin-cabrera-fighter-outfits-concepts2.gif",
          "https://cdnb.artstation.com/p/assets/images/images/089/804/471/large/martin-cabrera-1-front-back-view.jpg"
        ],
        "client": "Elite: Ring of Madness"
      }
    ]
  },
  "storyboard": {
    "cover": "https://cdnb.artstation.com/p/assets/images/images/089/804/493/large/martin-cabrera-storyboards.jpg",
    "featured": {
      "type": "video",
      "url": "https://www.youtube.com/watch?v=_0mumdcTSWg",
      "title": {
        "en": "Emergence — Animatic trailer",
        "es": "Emergence — Tráiler animatic"
      },
      "text": {
        "en": "Sci-fi animatic trailer · A story by David S. Goyer.",
        "es": "Tráiler animatic de ciencia ficción · Una historia de David S. Goyer."
      }
    },
    "cv": "storyboard",
    "items": [
      {
        "type": "video",
        "url": "https://www.youtube.com/watch?v=tluk6mlrJSA",
        "title": {
          "en": "Languages explained… badly",
          "es": "Idiomas explicados… mal"
        },
        "text": {
          "en": "Comedy sequence. Timing, acting and staging for a short comedic animatic.",
          "es": "Secuencia de comedia. Timing, actuación y puesta en escena para un animatic cómico."
        }
      },
      {
        "type": "video",
        "url": "https://vimeo.com/681557034",
        "title": {
          "en": "Wanted! — Animatic",
          "es": "Wanted! — Animatic"
        },
        "text": {
          "en": "Action sequence animatic.",
          "es": "Animatic de una secuencia de acción."
        }
      },
      {
        "type": "video",
        "url": "https://vimeo.com/552552911",
        "title": {
          "en": "Medal of Blood — Episode 1",
          "es": "Medal of Blood — Episodio 1"
        },
        "text": {
          "en": "Action animatic using 3D backgrounds and cameras to build depth and composition.",
          "es": "Animatic de acción con fondos y cámaras 3D para dar profundidad y composición."
        }
      },
      {
        "type": "video",
        "url": "https://vimeo.com/578822624",
        "title": {
          "en": "Medal of Blood — Episode 2",
          "es": "Medal of Blood — Episodio 2"
        },
        "text": {
          "en": "The battle intensifies and leads to an unexpected ending.",
          "es": "La batalla se intensifica y lleva a un final inesperado."
        }
      },
      {
        "type": "video",
        "url": "https://vimeo.com/127055374",
        "title": {
          "en": "Thirst, the last drop — Animatic film",
          "es": "Sed, la última gota — Película animatic"
        },
        "text": {
          "en": "Full animatic for the animated short film (English subtitles).",
          "es": "Animatic completo del cortometraje animado (subtítulos en inglés)."
        }
      },
      {
        "type": "storyboard",
        "speakerdeck": "654bf17147774ffe86e82dbcf77500c4",
        "panels": 185,
        "title": {
          "en": "Little Boy and the Magician",
          "es": "El niño y el mago"
        },
        "text": {
          "en": "Dramatic sequence. A contemporary take on the magician's show, using high and low angles to define each character.",
          "es": "Secuencia dramática. Una versión contemporánea del show del mago, con ángulos altos y bajos para definir a cada personaje."
        }
      },
      {
        "type": "storyboard",
        "speakerdeck": "14e5313090de4a3eb243333399f09b8d",
        "panels": 267,
        "title": {
          "en": "Medal of Blood — First fight",
          "es": "Medal of Blood — Primera pelea"
        },
        "text": {
          "en": "Fight sequence. Opening scenes of the series, exploring new ways to stage action.",
          "es": "Secuencia de pelea. Escenas iniciales de la serie, explorando nuevas formas de narrar la acción."
        }
      },
      {
        "type": "storyboard",
        "speakerdeck": "35804a9ee60649f6863f4f206b4affc9",
        "panels": 313,
        "title": {
          "en": "Medal of Blood — Round 2",
          "es": "Medal of Blood — Round 2"
        },
        "text": {
          "en": "Fight sequence. Clean, readable staging even in the fastest moments.",
          "es": "Secuencia de pelea. Puesta en escena clara y legible incluso en los momentos más rápidos."
        }
      },
      {
        "type": "gallery",
        "title": {
          "en": "Fighters — Storyboards",
          "es": "Luchadores — Storyboards"
        },
        "text": {
          "en": "Storyboards for the fighters' animations.",
          "es": "Storyboards para las animaciones de los luchadores."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/089/804/493/large/martin-cabrera-storyboards.jpg"
        ],
        "client": "Elite: Ring of Madness"
      }
    ]
  },
  "concept-art": {
    "cover": "https://cdnb.artstation.com/p/assets/images/images/089/840/601/large/martin-cabrera-sheet-deathmatch.jpg",
    "cv": "concept",
    "items": [
      {
        "type": "gallery",
        "title": {
          "en": "Fighters",
          "es": "Luchadores"
        },
        "text": {
          "en": "Character development for the fighting game Elite: Ring of Madness. Modular designs ready for cutout animation in Unity.",
          "es": "Desarrollo de personajes para el juego de pelea Elite: Ring of Madness. Diseños modulares listos para animación cutout en Unity."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/089/804/471/large/martin-cabrera-1-front-back-view.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/804/474/large/martin-cabrera-character-variations-1.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/804/475/large/martin-cabrera-character-variations-2.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/804/476/large/martin-cabrera-character-variations-3.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/804/799/large/martin-cabrera-quick-oufit-concepts.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/804/479/original/martin-cabrera-fighter-outfits-concepts1.gif",
          "https://cdna.artstation.com/p/assets/images/images/089/804/482/original/martin-cabrera-fighter-outfits-concepts2.gif"
        ],
        "client": "Elite: Ring of Madness"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Bosses",
          "es": "Jefes"
        },
        "text": {
          "en": "Boss characters designed to fit the world and tone of the game.",
          "es": "Personajes jefe diseñados para encajar en el mundo y el tono del juego."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/089/840/548/large/martin-cabrera-concept-deathmatch-ch01.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/840/554/large/martin-cabrera-concept-deathmatch-ch02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/840/578/large/martin-cabrera-concept-deathmatch-ch04.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/840/584/large/martin-cabrera-concept-deathmatch-ch07.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/840/591/large/martin-cabrera-concept-deathmatch-ch08.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/840/601/large/martin-cabrera-sheet-deathmatch.jpg"
        ],
        "client": "Elite: Ring of Madness"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Managers",
          "es": "Managers"
        },
        "text": {
          "en": "Manager characters, from first sketches to final designs.",
          "es": "Personajes managers, desde los primeros bocetos hasta el diseño final."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/090/000/798/large/martin-cabrera-managers-pages.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/823/large/martin-cabrera-concept01.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/824/large/martin-cabrera-concept02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/828/large/martin-cabrera-concept04.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/856/large/martin-cabrera-concept01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/859/large/martin-cabrera-concept02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/861/large/martin-cabrera-concept03.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/886/large/martin-cabrera-concept01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/891/large/martin-cabrera-concept02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/894/large/martin-cabrera-concept03.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/918/large/martin-cabrera-concept01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/921/large/martin-cabrera-concept02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/001/085/large/martin-cabrera-concept01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/001/093/large/martin-cabrera-concept02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/001/098/large/martin-cabrera-concept03.jpg"
        ],
        "client": "Elite: Ring of Madness"
      },
      {
        "type": "gallery",
        "title": {
          "en": "The Butcher",
          "es": "The Butcher"
        },
        "text": {
          "en": "Character design inspired by the Mad Max universe: line art, color, shading and variations.",
          "es": "Diseño de personaje inspirado en el universo Mad Max: línea, color, sombreado y variaciones."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/056/681/704/large/martin-cabrera-the-butcher-martin-cabrera.jpg",
          "https://cdna.artstation.com/p/assets/images/images/056/681/426/large/martin-cabrera-the-butcher-color-shading.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/056/681/431/large/martin-cabrera-the-butcher-color.jpg",
          "https://cdna.artstation.com/p/assets/images/images/056/681/684/large/martin-cabrera-the-butcher-line-art.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/056/681/699/large/martin-cabrera-the-butcher03-variations.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/056/681/687/large/martin-cabrera-the-butcher04.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/056/681/691/large/martin-cabrera-the-butcher03.jpg",
          "https://cdna.artstation.com/p/assets/images/images/056/681/696/large/martin-cabrera-the-butcher02.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Norton's Warlock",
          "es": "Norton's Warlock"
        },
        "text": {
          "en": "Full character design process, step by step, to the final piece.",
          "es": "Proceso completo de diseño de personaje, paso a paso, hasta la pieza final."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/020/527/602/large/martin-cabrera-01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/020/527/611/large/martin-cabrera-02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/020/527/622/large/martin-cabrera-03.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/020/527/627/large/martin-cabrera-04.jpg",
          "https://cdna.artstation.com/p/assets/images/images/020/527/634/large/martin-cabrera-05.jpg",
          "https://cdna.artstation.com/p/assets/images/images/020/527/596/large/martin-cabrera-06.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/020/527/599/large/martin-cabrera-07.jpg",
          "https://cdna.artstation.com/p/assets/images/images/020/527/606/large/martin-cabrera-08.jpg",
          "https://cdna.artstation.com/p/assets/images/images/020/527/718/large/martin-cabrera-09.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Thirst, the last drop — Characters",
          "es": "Sed, la última gota — Personajes"
        },
        "text": {
          "en": "Character designs for animation for the short series.",
          "es": "Diseño de personajes para animación de la serie corta."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/033/050/899/large/martin-cabrera-portada-artstation.jpg",
          "https://cdna.artstation.com/p/assets/images/images/033/051/024/large/martin-cabrera-ifar.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/033/051/031/large/martin-cabrera-siriel.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/033/051/033/large/martin-cabrera-gidio.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/033/051/037/large/martin-cabrera-eidon.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/033/051/041/large/martin-cabrera-doc-you.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/033/051/045/large/martin-cabrera-kel.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Fhacktions — Characters",
          "es": "Fhacktions — Personajes"
        },
        "text": {
          "en": "Hackers, families and factions: character concepts for the mobile game.",
          "es": "Hackers, familias y facciones: conceptos de personajes para el juego móvil."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/018/181/938/large/martin-cabrera-personajes-juntos.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/181/948/large/martin-cabrera-1.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/018/181/949/large/martin-cabrera-2.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/181/952/large/martin-cabrera-3.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/181/956/large/martin-cabrera-4.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/018/181/941/large/martin-cabrera-5.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/018/181/943/large/martin-cabrera-6.jpg"
        ],
        "client": "Fhacktions · Posibillian Tech"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Astos — MOBA assassin",
          "es": "Astos — Asesino MOBA"
        },
        "text": {
          "en": "Character proposals for a mobile MOBA.",
          "es": "Propuestas de personaje para un MOBA móvil."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/018/846/034/large/martin-cabrera-astos-conceptart-color.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/846/036/large/martin-cabrera-astos-conceptart-color02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/018/846/313/large/martin-cabrera-astos-conceptart-color03.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Knight King",
          "es": "Knight King"
        },
        "text": {
          "en": "Creature commissioned by Legendary Games.",
          "es": "Criatura encargada por Legendary Games."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/055/370/099/large/martin-cabrera-monster-robot-with-darkbg.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/055/370/093/large/martin-cabrera-monster-robot-with-bg.jpg",
          "https://cdna.artstation.com/p/assets/images/images/055/370/160/large/martin-cabrera-11.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/091/838/487/large/martin-cabrera-illustration.webp"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Millennia — Lead Artist",
          "es": "Millennia — Lead Artist"
        },
        "text": {
          "en": "Art for Millennia (Paradox Interactive), produced at Posibillian Tech.",
          "es": "Arte para Millennia (Paradox Interactive), producido en Posibillian Tech."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/089/003/910/large/martin-cabrera-saanbushman-thumbnail01.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/004/464/large/martin-cabrera-mastodon-render02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/004/467/large/martin-cabrera-nomx-render.jpg"
        ],
        "client": "Paradox Interactive"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Cubieverse — Lead Artist & Art Producer",
          "es": "Cubieverse — Lead Artist y Art Producer"
        },
        "text": {
          "en": "Art direction and production for the game Cubieverse.",
          "es": "Dirección de arte y producción para el juego Cubieverse."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/089/003/501/large/martin-cabrera-cubiverse-portada.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/003/506/large/martin-cabrera-gn8kisbxiae9nx1.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/003/504/large/martin-cabrera-ggc4qnpsojgqfkgib7di3b2dni.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/003/499/large/martin-cabrera-blueprints-shop-window-preview.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/003/510/large/martin-cabrera-graphic-cubee-blueprint-in-shop.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/003/512/large/martin-cabrera-shop-ui-1.jpg"
        ],
        "client": "Posibillian Tech"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Character sheet — Anime",
          "es": "Hoja de personaje — Anime"
        },
        "text": {
          "en": "Haruto Kagetsu.",
          "es": "Haruto Kagetsu."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/094/045/925/large/martin-cabrera-ninja-scroll-character-style.webp"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Warriors of the Sun",
          "es": "Guerreros del Sol"
        },
        "text": {
          "en": "Concept.",
          "es": "Concepto."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/093/536/185/large/martin-cabrera-warriors-of-the-sun.webp"
        ]
      }
    ]
  },
  "backgrounds": {
    "cover": "https://cdnb.artstation.com/p/assets/images/images/089/806/535/large/martin-cabrera-abandoned.jpg",
    "cv": "concept",
    "items": [
      {
        "type": "gallery",
        "title": {
          "en": "Fight arenas",
          "es": "Arenas de pelea"
        },
        "text": {
          "en": "Backgrounds for the fighting game, designed for gameplay readability and mood.",
          "es": "Fondos para el juego de pelea, pensados para la legibilidad del gameplay y la atmósfera."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/089/806/535/large/martin-cabrera-abandoned.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/806/506/large/martin-cabrera-desert.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/806/493/large/martin-cabrera-bar.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/806/500/large/martin-cabrera-casino.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/806/520/large/martin-cabrera-prison-bg05-18.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/806/824/large/martin-cabrera-alley.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/806/827/large/martin-cabrera-coliseum.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/806/829/large/martin-cabrera-rusty02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/806/831/large/martin-cabrera-stadium01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/806/833/large/martin-cabrera-stadium02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/806/512/original/martin-cabrera-manager-bg-sample.gif"
        ],
        "client": "Elite: Ring of Madness"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Managers' rooms",
          "es": "Salas de los managers"
        },
        "text": {
          "en": "Environments for each manager, from concept to final render.",
          "es": "Escenarios para cada manager, del concepto al render final."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/090/000/835/large/martin-cabrera-lilith-bg-render-01.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/838/large/martin-cabrera-lilith-bg-render-02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/847/large/martin-cabrera-lilith-bg-render-03.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/852/large/martin-cabrera-lilith-bg-render-04.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/872/large/martin-cabrera-jack-stone-bg01.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/876/large/martin-cabrera-jack-stone-sitted-concept01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/879/large/martin-cabrera-jack-stone-sitted-concept02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/884/large/martin-cabrera-jack-stone-sitted-concept03.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/900/large/martin-cabrera-scarlet-bg01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/909/large/martin-cabrera-scarlet-bg02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/912/large/martin-cabrera-scarlet-bg04.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/916/large/martin-cabrera-scarlet-bg07.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/000/938/large/martin-cabrera-manager01-bg.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/000/941/large/martin-cabrera-manager02-bg.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/001/114/large/martin-cabrera-the-kingmaker-bg01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/001/101/large/martin-cabrera-the-kingmaker-bg-b1.jpg",
          "https://cdna.artstation.com/p/assets/images/images/090/001/104/large/martin-cabrera-the-kingmaker-bg-c1.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/090/001/109/large/martin-cabrera-the-kingmaker-bg-d1.jpg"
        ],
        "client": "Elite: Ring of Madness"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Fhacktions — Loading screens",
          "es": "Fhacktions — Pantallas de carga"
        },
        "text": {
          "en": "Loading screen illustrations, from line and values to final color.",
          "es": "Ilustraciones para pantallas de carga, de línea y valores a color final."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/012/434/811/large/martin-cabrera-loading-pantalla03.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/012/434/701/large/martin-cabrera-loading-gris-web.jpg",
          "https://cdna.artstation.com/p/assets/images/images/012/434/702/large/martin-cabrera-loading-lineasytonos-web.jpg",
          "https://cdna.artstation.com/p/assets/images/images/014/712/984/large/martin-cabrera-smith-loading-web01.jpg"
        ],
        "client": "Fhacktions · Posibillian Tech"
      }
    ]
  },
  "illustration": {
    "cover": "https://cdnb.artstation.com/p/assets/images/images/089/226/817/large/martin-cabrera-greg-illustration.jpg",
    "cv": "generalist",
    "items": [
      {
        "type": "gallery",
        "title": {
          "en": "Greg — D&D",
          "es": "Greg — D&D"
        },
        "text": {
          "en": "Original character commissioned by a D&D player.",
          "es": "Personaje original encargado por un jugador de D&D."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/089/226/817/large/martin-cabrera-greg-illustration.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/226/812/large/martin-cabrera-greg-illustration-portada.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/089/809/163/large/martin-cabrera-gabriel-greg-lineart.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/226/828/large/martin-cabrera-gabriel-greg02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/089/226/842/large/martin-cabrera-gabriel-greg.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Castlevania: Symphony of the Night",
          "es": "Castlevania: Symphony of the Night"
        },
        "text": {
          "en": "Fan art of Alucard and the Master Librarian.",
          "es": "Fan art de Alucard y el Maestro Bibliotecario."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/024/940/005/large/martin-cabrera-martin-cabrera.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/024/938/983/large/martin-cabrera-1.jpg",
          "https://cdna.artstation.com/p/assets/images/images/024/938/984/large/martin-cabrera-2.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/024/938/985/large/martin-cabrera-3.jpg",
          "https://cdna.artstation.com/p/assets/images/images/024/938/986/large/martin-cabrera-4.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Bath Time!",
          "es": "¡Hora del baño!"
        },
        "text": {
          "en": "Children's book cover with playful colors and expressive characters.",
          "es": "Portada de libro infantil con colores alegres y personajes expresivos."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/093/336/969/large/martin-cabrera-bath-time-edit.webp"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Valley Journey",
          "es": "Viaje al valle"
        },
        "text": {
          "en": "A boy exploring a colorful valley.",
          "es": "Un niño explorando un valle lleno de color."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/093/337/807/large/martin-cabrera-valley.webp"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Batman — New suit",
          "es": "Batman — Nuevo traje"
        },
        "text": {
          "en": "From line art to final color.",
          "es": "De la línea al color final."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/042/596/276/large/martin-cabrera-karai-mbopi-color.jpg",
          "https://cdna.artstation.com/p/assets/images/images/042/596/282/large/martin-cabrera-karai-mbopi-solid-color.jpg",
          "https://cdna.artstation.com/p/assets/images/images/042/596/284/large/martin-cabrera-karai-mbopi-lineart.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Kenshin — Fan art",
          "es": "Kenshin — Fan art"
        },
        "text": {
          "en": "Samurai X poster.",
          "es": "Póster de Samurai X."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/093/443/939/large/martin-cabrera-kenshin-poster.webp"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "The Falajitax",
          "es": "El Falajitax"
        },
        "text": {
          "en": "Creature from the Maka culture of Paraguay, for a board game.",
          "es": "Criatura de la cultura Maká del Paraguay, para un juego de mesa."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/039/400/759/large/martin-cabrera-falajitax.jpg",
          "https://cdna.artstation.com/p/assets/images/images/039/400/812/large/martin-cabrera-falajitax2.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/039/400/817/large/martin-cabrera-falajitax3.jpg",
          "https://cdna.artstation.com/p/assets/images/images/039/400/938/large/martin-cabrera-img-0203-2.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "John — Demon Hunter",
          "es": "John — Cazador de demonios"
        },
        "text": {
          "en": "Commissioned illustration.",
          "es": "Ilustración por encargo."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/026/138/788/large/martin-cabrera-john-munoz-illustration-web-rgb-low.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/026/138/791/large/martin-cabrera-option-2.jpg",
          "https://cdna.artstation.com/p/assets/images/images/026/138/790/large/martin-cabrera-lineart-martin-cabrera.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Wonder Woman",
          "es": "Wonder Woman"
        },
        "text": {
          "en": "Values and shading study.",
          "es": "Estudio de valores y sombreado."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/018/915/365/large/martin-cabrera-wonder-woman-color.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/915/364/large/martin-cabrera-wonder-woman-shading.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Dallas 13 — Vigilante 8",
          "es": "Dallas 13 — Vigilante 8"
        },
        "text": {
          "en": "Fan art of a childhood favorite.",
          "es": "Fan art de un favorito de la infancia."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/037/374/992/large/martin-cabrera-dallas-y-palomino.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/037/374/989/large/martin-cabrera-dalas-13.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/037/375/221/large/martin-cabrera-b-w-palomino.jpg"
        ]
      },
      {
        "type": "gallery",
        "title": {
          "en": "Fhacktions — Key art",
          "es": "Fhacktions — Key art"
        },
        "text": {
          "en": "Posters and key art for the mobile game.",
          "es": "Pósters y key art para el juego móvil."
        },
        "images": [
          "https://cdna.artstation.com/p/assets/images/images/011/312/758/large/martin-cabrera-striker-portadaweb.jpg",
          "https://cdna.artstation.com/p/assets/images/images/011/312/768/large/martin-cabrera-striker-omega.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/011/323/715/large/martin-cabrera-fixer-illustrationweb.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/014/104/653/large/martin-cabrera-clare-version01.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/014/712/989/large/martin-cabrera-smith-loading-web02.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/019/115/777/large/martin-cabrera-martin-cabrera-condor-02.jpg",
          "https://cdna.artstation.com/p/assets/images/images/019/115/784/large/martin-cabrera-martin-cabrera-enmascarado-misiones-web.jpg",
          "https://cdna.artstation.com/p/assets/images/images/019/115/800/large/martin-cabrera-martin-cabrera-clara-misiones.jpg",
          "https://cdna.artstation.com/p/assets/images/images/019/115/812/large/martin-cabrera-martin-cabrera-the-order-web.jpg"
        ],
        "client": "Fhacktions · Posibillian Tech"
      },
      {
        "type": "gallery",
        "title": {
          "en": "Blackout — Book cover",
          "es": "Blackout — Portada de libro"
        },
        "text": {
          "en": "Cover for the sci-fi novel Blackout.",
          "es": "Portada para la novela de ciencia ficción Blackout."
        },
        "images": [
          "https://cdnb.artstation.com/p/assets/images/images/018/567/939/large/martin-cabrera-ilustracion-libro.jpg",
          "https://cdna.artstation.com/p/assets/images/images/018/567/822/large/martin-cabrera-greyscale-bookcover.jpg",
          "https://cdnb.artstation.com/p/assets/images/images/018/567/823/large/martin-cabrera-propuesta01.jpg"
        ]
      }
    ]
  }
  }
};
