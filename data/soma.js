// ============================================================
//  CASO SOMA (/work/soma). Textos en inglés (en) y español (es) uno al lado del otro.
//  Los datos de la ficha (año, contexto, disciplinas, equipo, rol) están en portfolioData.js
//  y translations.js, como en los demás proyectos.
//  Archivos: public/img/soma/. Si un archivo todavía no existe, la página muestra un
//  recuadro con su nombre. Después de agregar archivos: node scripts/image-sizes.mjs
//  [COMPLETAR] = dato pendiente: queda visible en la página a propósito.
// ============================================================

const S = (name) => `/img/soma/${name}`;
// Lista de páginas numeradas: pages("06-editorial-p", 50) → [.../06-editorial-p01.webp, …]
const pages = (prefix, n) => Array.from({ length: n }, (_, i) => S(`${prefix}${String(i + 1).padStart(2, "0")}.webp`));

export const soma = {
  hero: { video: S("hero.mp4"), poster: S("hero.webp") },

  sections: [
    {
      id: "problem", n: "01",
      label: { en: "The problem", es: "El problema" },
      title: { en: "Adults were watching, not playing.", es: "Los adultos miraban, no jugaban." },
      body: {
        en: "We started by walking the area between Parque Saavedra and Coghlan station, looking at who uses public space and how. Older adults and children share the same parks but rarely the same activity. In the playgrounds we observed, adults sat on the edge, supervising. The space was designed for one generation and only tolerated by the other.",
        es: "Empezamos recorriendo la zona entre Parque Saavedra y la estación Coghlan, mirando quién usa el espacio público y cómo. Personas mayores y chicos comparten los mismos parques, pero casi nunca la misma actividad. En las plazas que observamos, los adultos se sentaban en el borde a vigilar. El espacio estaba diseñado para una generación y la otra solo lo toleraba.",
      },
      blocks: [
        { type: "image", src: S("01-mapa-recorrido.webp"), ratio: 16 / 9,
          alt: { en: "Map of the route walked between Parque Saavedra and Coghlan station.", es: "Mapa del recorrido entre Parque Saavedra y la estación Coghlan." } },
        { type: "pair", caption: { en: "Field notes from Parque Saavedra and Parque Las Américas.", es: "Notas de campo en Parque Saavedra y Parque Las Américas." },
          items: [
            { src: S("01-parque-saavedra.webp"), alt: { en: "Field notes, Parque Saavedra.", es: "Notas de campo, Parque Saavedra." } },
            { src: S("01-parque-americas.webp"), alt: { en: "Field notes, Parque Las Américas.", es: "Notas de campo, Parque Las Américas." } },
          ] },
      ],
    },

    {
      id: "turns", n: "02",
      label: { en: "Turning points", es: "Los giros" },
      title: { en: "Five decisions that changed the project.", es: "Cinco decisiones que cambiaron el proyecto." },
      blocks: [{ type: "turns", items: [
        { title: { en: "From recreation for older adults to play between generations", es: "De la recreación del adulto mayor al juego entre generaciones" },
          text: { en: "Fieldwork changed the question. If the adult only supervises, the encounter never happens. Every activity now needs two people, and either one can lead.",
                  es: "El trabajo de campo cambió la pregunta. Si el adulto solo vigila, el encuentro no sucede. Ahora cada actividad necesita dos personas y cualquiera puede guiar." },
          before: S("02-g1-antes.webp"), after: S("02-g1-despues.webp") },
        { title: { en: "From one garden to a system in three places", es: "De una huerta a un sistema en tres lugares" },
          text: { en: "A single visit does not build a bond. We split SOMA into a place to meet, neighbourhood gardens to keep growing together, and a kit for home.",
                  es: "Una visita no construye un vínculo. Dividimos SOMA en un lugar de encuentro, huertas barriales para seguir cultivando juntos y un kit para la casa." },
          before: S("02-g2-antes.webp"), after: S("02-g2-despues.webp") },
        { title: { en: "From a circular garden to a route of stations", es: "De una huerta circular a un recorrido de estaciones" },
          text: { en: "The first Casa Madre was a ring of planters. We turned it into a continuous route where each station makes a plant process playable for two.",
                  es: "La primera Casa Madre era un anillo de canteros. La convertimos en un recorrido continuo donde cada estación vuelve jugable un proceso de las plantas para dos personas." },
          before: S("02-g3-antes.webp"), after: S("02-g3-despues.webp") },
        { title: { en: "From an app to paper and soil", es: "De una app al papel y la tierra" },
          text: { en: "We designed an app to follow the crops, then dropped it. Analogue records, a logbook and a home kit kept the pair looking at the plant and at each other, not at a screen.",
                  es: "Diseñamos una app para acompañar el cultivo y la descartamos. El registro analógico, la bitácora y el kit mantienen a la dupla mirando la planta y a la otra persona, no una pantalla." },
          before: S("02-g4-antes.webp"), after: S("02-g4-despues.webp") },
        { title: { en: "From mechanisms that look good to mechanisms that work", es: "De mecanismos que se ven bien a mecanismos que funcionan" },
          text: { en: "After a tough review we redesigned the gestures. Flor de Luz now opens with two people's weight through opposing cables and a counterweight, the only principle an engineer approved. The tree's pumps became two wheels at two heights.",
                  es: "Después de una corrección muy dura rediseñamos los gestos. Flor de Luz ahora se abre con el peso de dos personas mediante cables antagonistas y contrapeso, el único principio que aprobó una ingeniera. Las bombas del árbol pasaron a ser dos ruedas a dos alturas." },
          before: S("02-g5-antes.webp"), after: S("02-g5-despues.webp") },
      ] }],
    },

    {
      id: "system", n: "03",
      label: { en: "The system", es: "El sistema" },
      title: { en: "One encounter is not enough. We designed what comes after.", es: "Un encuentro no alcanza. Diseñamos lo que viene después." },
      body: {
        en: "SOMA works in three places. Casa SOMA is where people meet and play. Neighbourhood gardens are where the pair keeps growing something together, week after week. A home kit carries the practice into daily life. Each place hands people, seeds and records on to the next.",
        es: "SOMA funciona en tres lugares. Casa SOMA es donde las personas se conocen y juegan. Los brotes barriales son donde la dupla sigue cultivando algo juntos, semana a semana. Un kit lleva la práctica a la vida diaria. Cada lugar pasa personas, semillas y registros al siguiente.",
      },
      blocks: [
        { type: "video", src: S("03-sistema.mp4"), poster: S("03-sistema.webp"), ratio: 16 / 9,
          alt: { en: "Diagram of the SOMA system: Casa SOMA, neighbourhood gardens and home kit.", es: "Diagrama del sistema SOMA: Casa SOMA, brotes barriales y kit para el hogar." } },
        { type: "row", items: [
          { src: S("03-casa-soma.webp"), caption: { en: "Casa SOMA, Parque Agronomía", es: "Casa SOMA, Parque Agronomía" },
            alt: { en: "Render of Casa SOMA.", es: "Render de Casa SOMA." } },
          { src: S("03-brote-coghlan.webp"), caption: { en: "Neighbourhood garden, Coghlan", es: "Brote barrial, Coghlan" },
            alt: { en: "Render of the neighbourhood garden at Coghlan station: raised beds, a greenhouse and figures of older adults and children among the plants.", es: "Render del brote barrial de la estación Coghlan: canteros elevados, un invernadero y figuras de personas mayores y chicos entre las plantas." } },
          { src: S("03-kit.webp"), caption: { en: "Home kit", es: "Kit para el hogar" },
            alt: { en: "The SOMA home kit.", es: "El kit SOMA para el hogar." } },
        ] },
      ],
    },

    {
      id: "journey", n: "04",
      label: { en: "The journey", es: "El recorrido" },
      title: { en: "Seven stations, each one needs two.", es: "Siete estaciones, y cada una necesita dos." },
      body: {
        en: "Casa SOMA is a continuous route, not a collection of games. Each station turns a plant process into something two people do together: guiding a seed, choosing where water goes, opening a flower with their weight. A yellow path links them, and the pergola closes the visit, where the pair picks up their kit.",
        es: "Casa SOMA es un recorrido continuo, no una colección de juegos. Cada estación convierte un proceso de las plantas en algo que dos personas hacen juntas: guiar una semilla, elegir por dónde va el agua, abrir una flor con su peso. Un camino amarillo las une y la pérgola cierra la visita, donde la dupla retira su kit.",
      },
      blocks: [{
        type: "plan", src: S("04-planta.webp"), ratio: 3 / 2,
        alt: { en: "Plan of Casa SOMA with the route and its stations.", es: "Planta de Casa SOMA con el recorrido y sus estaciones." },
        // x, y = posición del punto sobre la planta, en % del ancho y del alto.
        // [COMPLETAR] Son posiciones provisorias: hay que ajustarlas cuando esté 04-planta.webp.
        stations: [
          { n: "01", x: 14, y: 30, name: "Laberinto de la semilla", src: S("04-est-01.webp"),
            line: { en: "Tilt the maze together to guide the seed.", es: "Inclinen juntos el laberinto para guiar la semilla." } },
          { n: "02", x: 27, y: 20, name: "Suelo Vivo", src: S("04-est-02.webp"),
            line: { en: "Look through windows at roots and soil life.", es: "Miren por las ventanas las raíces y la vida del suelo." } },
          { n: "03", x: 42, y: 28, name: "Riego", src: S("04-est-03.webp"),
            line: { en: "One pumps, the other opens valves, then swap.", es: "Uno bombea, el otro abre válvulas, y después cambian." } },
          { n: "04", x: 56, y: 44, name: "Canales", src: S("04-est-04.webp"),
            line: { en: "Each turns a wheel and follows the flow up the tree.", es: "Cada uno gira una rueda y sigue el flujo por el árbol." },
            note: { en: "The wheels are a game: plants do not pump.", es: "Las ruedas son un juego: las plantas no bombean." } },
          { n: "05", x: 44, y: 62, name: "Flor de Luz", src: S("04-est-05.webp"),
            line: { en: "Step on two platforms to open the flower.", es: "Pisen las dos plataformas para abrir la flor." } },
          { n: "06", x: 28, y: 72, name: "Huerta Viva", src: S("04-est-06.webp"),
            line: { en: "One finds, the other looks closer with the lens.", es: "Uno encuentra, el otro mira de cerca con la lupa." } },
          { n: "07", x: 50, y: 82, name: "Polinizador", src: S("04-est-07.webp"),
            line: { en: "Pull two ropes to carry the pollen to the flower.", es: "Tiren de dos cuerdas para llevar el polen a la flor." } },
          { n: "—", x: 76, y: 74, name: "Pérgola", src: S("04-pergola.webp"),
            line: { en: "Rest, share what you found, take your kit home.", es: "Descansen, compartan lo que encontraron y llévense el kit." } },
        ],
      }],
    },

    {
      id: "making", n: "05",
      label: { en: "Making it real", es: "Hacerlo real" },
      title: { en: "Designed to be built.", es: "Diseñado para construirse." },
      body: {
        en: "Every piece is documented for fabrication: galvanised and painted steel, folded and perforated sheet, timber and concrete. We drew dimensions for two body sizes, defined joints and mechanisms, and organised everything in an industrial catalogue coded by family. It is a working edition: it shows what is resolved and flags what still needs engineering.",
        es: "Cada pieza está documentada para fabricarse: acero galvanizado y pintado, chapa plegada y perforada, madera y hormigón. Dibujamos medidas para dos tamaños de cuerpo, definimos uniones y mecanismos y organizamos todo en un catálogo industrial con códigos por familia. Es una edición de trabajo: muestra lo resuelto y marca lo que todavía necesita ingeniería.",
      },
      blocks: [
        { type: "image", src: S("05-lamina-huertas-vinculo.webp"), ratio: 16 / 9, zoom: true,
          alt: { en: "Technical sheet of the Huertas Vínculo planters.", es: "Lámina técnica de los canteros de Huertas Vínculo." } },
        { type: "video", src: S("05-despiece.mp4"), poster: S("05-despiece.webp"), ratio: 16 / 9,
          alt: { en: "Exploded view of a SOMA piece.", es: "Despiece de una pieza de SOMA." } },
        { type: "cover", front: S("05-catalogo-tapa.webp"), back: S("05-catalogo-contratapa.webp"),
          pagesPrefix: "05-catalogo-p",
          caption: { en: "Industrial catalogue, A5 · products coded by family.", es: "Catálogo industrial, A5 · productos codificados por familia." },
          alt: { en: "Cover of the SOMA industrial catalogue: icons of the stations in a dotted grid.", es: "Tapa del catálogo industrial de SOMA: íconos de las estaciones en una grilla punteada." },
          altBack: { en: "Back cover of the catalogue with the SOMA logo.", es: "Contratapa del catálogo con el logo de SOMA." } },
      ],
    },

    {
      id: "communication", n: "06",
      label: { en: "Communicating it", es: "Comunicarlo" },
      title: { en: "One piece for each moment.", es: "Una pieza para cada momento." },
      body: {
        en: "Each piece has one job. Before the visit, the website and a short film invite people to come as a pair. During it, a folding map guides the route. After it, the interactive book and the logbook keep the conversation going. The catalogue speaks to whoever builds it.",
        es: "Cada pieza tiene una sola función. Antes de la visita, la web y un video corto invitan a venir de a dos. Durante, un mapa plegable guía el recorrido. Después, la editorial interactiva y la bitácora sostienen la conversación. El catálogo le habla a quien lo construye.",
      },
      blocks: [
        { type: "book", pages: pages("06-editorial-p", 50), cover: true,
          caption: { en: "Interactive book · flaps, wheels and stickers for two readers.", es: "Editorial interactiva · solapas, ruedas y stickers para dos lectores." },
          alt: { en: "Interactive book, page", es: "Editorial interactiva, página" } },
        { type: "accordion", prefixA: "06-mapa-a-", prefixB: "06-mapa-b-", title: "¡Vamos a crecer!",
          alt: { en: "Folding map, panel", es: "Mapa plegable, panel" } },
        { type: "book", pages: pages("06-bitacora-p", 8), cover: true,
          alt: { en: "Growing logbook, page", es: "Bitácora de cultivo, página" } },
        { type: "videos", items: [
          { src: S("06-manos-editorial.mp4"), poster: S("06-manos-editorial.webp"), alt: { en: "Hands using the interactive book.", es: "Manos usando la editorial interactiva." } },
          { src: S("06-mapa-desplegado.mp4"), poster: S("06-mapa-desplegado.webp"), alt: { en: "The folding map being unfolded.", es: "El mapa plegable desplegándose." } },
        ] },
        { type: "web", src: S("06-web.mp4"), poster: S("06-web.webp"), url: "[COMPLETAR URL de la web SOMA]",
          alt: { en: "Screen recording of the SOMA website.", es: "Grabación de la web de SOMA." } },
        { type: "film", src: S("06-audiovisual.mp4"), poster: S("06-audiovisual.webp"), title: "Se buscan cómplices · 56 s",
          alt: { en: "SOMA film.", es: "Audiovisual de SOMA." } },
      ],
    },

    {
      id: "next", n: "07",
      label: { en: "What's next", es: "Lo que falta" },
      title: { en: "What we still need to test.", es: "Lo que todavía tenemos que probar." },
      body: {
        en: "SOMA is a thesis, not a built park. The next steps are a working prototype of one Flor de Luz petal, a full mechanical model, and play sessions with real pairs to test the instructions and the role swaps.",
        es: "SOMA es una tesis, no un parque construido. Los próximos pasos son un prototipo funcional de un pétalo de la Flor de Luz, la maqueta mecánica completa y sesiones de juego con duplas reales para probar las consignas y el intercambio de roles.",
      },
      blocks: [],
    },
  ],

  credits: [
    { k: { en: "Team", es: "Equipo" }, v: "Eloísa Bosch, [COMPLETAR] Herran, [COMPLETAR] Moran" },
    { k: { en: "Engineering advice", es: "Asesoría de ingeniería" }, v: "Belén [COMPLETAR apellido]" },
    { k: { en: "Tutors", es: "Tutores" }, v: "[COMPLETAR]" },
  ],
  note: {
    en: "Some renders were generated or retouched with AI tools and are not photographs.",
    es: "Algunos renders se generaron o retocaron con herramientas de IA y no son fotografías.",
  },
};
