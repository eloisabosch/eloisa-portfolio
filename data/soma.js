// ============================================================
//  CASO SOMA (/work/soma). Textos en inglés (en) y español (es) uno al lado del otro.
//  Ficha (año, contexto, disciplinas, equipo, rol) y resumen: portfolioData.js y translations.js.
//  Archivos: public/img/soma/. Después de agregar o cambiar archivos: node scripts/image-sizes.mjs
//
//  Lugares preparados para piezas que todavía no están. Aparecen solos cuando existe el archivo;
//  mientras tanto, en el sitio publicado no se ve nada y en local (npm run dev) un recuadro gris:
//    04-recorrido.mp4 (+ .webp de póster)        video del recorrido en Blender
//    06-editorial-video.mp4 (+ .webp)            video de la editorial en uso
//    02-bitacora-proceso-p01.webp, p02…          páginas de la bitácora de proceso ("Ver páginas")
//    05-catalogo-p01.webp, p02…                  páginas del catálogo industrial
//    02-g1-antes.webp / 02-g1-despues.webp …     antes y después de los giros 1 a 5
//    hero.mp4, 03-sistema.mp4, 05-despiece.mp4, 05-lamina-huertas-vinculo.webp,
//    01-mapa-recorrido.webp, 06-web.mp4 (+ url)
// ============================================================

const S = (name) => `/img/soma/${name}`;
const pages = (prefix, n) => Array.from({ length: n }, (_, i) => S(`${prefix}${String(i + 1).padStart(2, "0")}.webp`));

export const soma = {
  hero: { video: S("hero.mp4"), poster: S("hero.webp") },

  sections: [
    {
      id: "problem", n: "01",
      label: { en: "The problem", es: "El problema" },
      title: { en: "Adults were watching, not playing.", es: "Los adultos miraban, no jugaban." },
      body: {
        en: "We started by walking the area between Parque Saavedra and Coghlan station, looking at who uses public space and how. Older adults and children share the same parks, but rarely the same activity. In the playgrounds we observed, adults sat on the edge and supervised. The space was designed for one generation and only tolerated by the other.",
        es: "Empezamos recorriendo la zona entre Parque Saavedra y la estación Coghlan, mirando quién usa el espacio público y cómo. Personas mayores y chicos comparten los mismos parques, pero casi nunca la misma actividad. En las plazas que observamos, los adultos se sentaban en el borde a vigilar. El espacio estaba pensado para una generación y la otra solo lo toleraba.",
      },
      blocks: [
        { type: "image", src: S("01-mapa-recorrido.webp"), ratio: 16 / 9,
          alt: { en: "Map of the route walked between Parque Saavedra and Coghlan station.", es: "Mapa del recorrido entre Parque Saavedra y la estación Coghlan." } },
      ],
    },

    {
      id: "turns", n: "02",
      label: { en: "Process", es: "Proceso" },
      title: { en: "Five decisions that changed the project.", es: "Cinco decisiones que cambiaron el proyecto." },
      blocks: [
        { type: "turns", items: [
          { title: { en: "From recreation for older adults to play between generations", es: "De la recreación del adulto mayor al juego entre generaciones" },
            text: { en: "Fieldwork changed the question. If the adult only supervises, the encounter never happens. Every activity now needs two people, and either of them can lead.",
                    es: "El trabajo de campo cambió la pregunta. Si el adulto solo vigila, el encuentro no sucede. Ahora cada actividad necesita dos personas, y cualquiera de las dos puede guiar." },
            before: S("02-g1-antes.webp"), after: S("02-g1-despues.webp") },
          { title: { en: "From one garden to a system in three places", es: "De una huerta a un sistema en tres lugares" },
            text: { en: "A single visit does not build a bond. We split SOMA into a place to meet, neighbourhood gardens to keep growing together, and a kit for home.",
                    es: "Una sola visita no construye un vínculo. Dividimos SOMA en un lugar de encuentro, huertas barriales para seguir cultivando juntos y un kit para la casa." },
            before: S("02-g2-antes.webp"), after: S("02-g2-despues.webp") },
          { title: { en: "From a circular garden to a route of stations", es: "De una huerta circular a un recorrido de estaciones" },
            text: { en: "The first version was a ring of planters. We turned it into a continuous route where each station makes a plant process playable for two.",
                    es: "La primera versión era un anillo de canteros. La convertimos en un recorrido continuo donde cada estación vuelve jugable, para dos personas, un proceso de las plantas." },
            before: S("02-g3-antes.webp"), after: S("02-g3-despues.webp") },
          { title: { en: "From an app to paper and soil", es: "De una app al papel y la tierra" },
            text: { en: "We designed an app to follow the crops, then dropped it. A logbook, a fanzine and a home kit keep the pair looking at the plant and at each other, not at a screen.",
                    es: "Diseñamos una app para acompañar el cultivo y la descartamos. Una bitácora, un fanzine y un kit mantienen a la dupla mirando la planta y a la otra persona, no una pantalla." },
            before: S("02-g4-antes.webp"), after: S("02-g4-despues.webp") },
          { title: { en: "From mechanisms that look good to mechanisms that work", es: "De mecanismos que se ven bien a mecanismos que funcionan" },
            text: { en: "After a tough review we redesigned the gestures. Flor de Luz now opens with the weight of two people, through opposing cables and a counterweight: the only principle an engineer approved. The pumps on the tree became two wheels at two heights.",
                    es: "Después de una corrección muy dura rediseñamos los gestos. Flor de Luz ahora se abre con el peso de dos personas, mediante cables antagonistas y contrapeso: el único principio que aprobó una ingeniera. Las bombas del árbol pasaron a ser dos ruedas a dos alturas." },
            before: S("02-g5-antes.webp"), after: S("02-g5-despues.webp") },
        ] },
        { type: "mockup", src: S("02-bitacora-proceso-mockup.webp"), pagesPrefix: "02-bitacora-proceso-p",
          caption: { en: "Process logbook · fieldwork, interviews, design problem and the mechanics of each game.", es: "Bitácora de proceso · trabajo de campo, entrevistas, problema de diseño y la mecánica de cada juego." },
          alt: { en: "Cover of the SOMA process logbook.", es: "Tapa de la bitácora de proceso de SOMA." } },
      ],
    },

    {
      id: "system", n: "03",
      label: { en: "The system", es: "El sistema" },
      title: { en: "One encounter is not enough. We designed what comes after.", es: "Un encuentro no alcanza. Diseñamos lo que viene después." },
      body: {
        en: "SOMA works in three places. Casa SOMA is where pairs meet and play. The neighbourhood gardens, starting at Coghlan station, are where they keep growing something together week after week, with shared plots, a greenhouse with a seed bank, compost bins and open workshops. A home kit carries the practice into daily life. Each place hands people, seeds and records on to the next.",
        es: "SOMA funciona en tres lugares. Casa SOMA es donde las duplas se encuentran y juegan. Los brotes barriales, empezando por la estación Coghlan, son donde siguen cultivando algo juntos semana a semana, con huertas compartidas, un invernadero con banco de semillas, composteras y talleres abiertos. Un kit lleva la práctica a la vida diaria. Cada lugar pasa personas, semillas y registros al siguiente.",
      },
      blocks: [
        { type: "video", src: S("03-sistema.mp4"), poster: S("03-sistema.webp"), ratio: 16 / 9,
          alt: { en: "Diagram of the SOMA system.", es: "Diagrama del sistema SOMA." } },
        { type: "row", items: [
          { src: S("03-casa-soma.webp"), caption: { en: "Casa SOMA, Parque Agronomía", es: "Casa SOMA, Parque Agronomía" },
            alt: { en: "Render of the entrance to Casa SOMA: a folded pink perforated-steel canopy in the park.", es: "Render de la entrada a Casa SOMA: un techo plegado de chapa perforada rosa en el parque." } },
          { src: S("03-brote-coghlan.webp"), caption: { en: "Neighbourhood garden, Coghlan station", es: "Brote barrial, estación Coghlan" },
            alt: { en: "Render of the neighbourhood garden at Coghlan station: raised beds, a greenhouse and neighbours among the plants.", es: "Render del brote barrial de la estación Coghlan: canteros elevados, un invernadero y vecinos entre las plantas." } },
          { src: S("03-kit.webp"), caption: { en: "Home kit", es: "Kit para el hogar" },
            alt: { en: "The SOMA home kit: a gingham drawstring bag with the SOMA logo.", es: "El kit SOMA para el hogar: una mochila de tela vichy con el logo de SOMA." } },
        ] },
        { type: "gallery", caption: { en: "Neighbourhood garden at Coghlan station, renders.", es: "Brote barrial en la estación Coghlan, renders." }, items: [
          { src: S("03-coghlan-02.webp"), caption: { en: "Huertas Vínculo", es: "Huertas Vínculo" } },
          { src: S("03-coghlan-03.webp"), caption: { en: "Huertas Vínculo · irrigation", es: "Huertas Vínculo · sistema de riego" } },
          { src: S("03-coghlan-04.webp"), caption: { en: "Huertas Vínculo · compost bins", es: "Huertas Vínculo · composteras" } },
          { src: S("03-coghlan-05.webp"), caption: { en: "Greenhouse", es: "Invernadero" } },
          { src: S("03-coghlan-06.webp"), caption: { en: "Greenhouse · SOMA tools", es: "Invernadero · herramientas SOMA" } },
          { src: S("03-coghlan-07.webp"), caption: { en: "Greenhouse · seed bank", es: "Invernadero · banco de semillas" } },
          { src: S("03-coghlan-08.webp"), caption: { en: "Workshops", es: "Talleres educativos" } },
          { src: S("03-coghlan-01.webp"), caption: { en: "Street furniture", es: "Mobiliario público" } },
          { src: S("03-coghlan-09.webp"), caption: { en: "Top view", es: "Vista superior" } },
        ] },
      ],
    },

    {
      id: "journey", n: "04",
      label: { en: "The route", es: "El recorrido" },
      title: { en: "Seven stations, each one needs two.", es: "Siete estaciones, y cada una necesita dos." },
      body: {
        en: "Casa SOMA is a continuous route, not a collection of games. Each station turns a plant process into something two people do together: guiding a seed, choosing where the water goes, opening a flower with their weight. A yellow path links them all, and the visit ends at the pergola, where the pair picks up their kit.",
        es: "Casa SOMA es un recorrido continuo, no una colección de juegos. Cada estación convierte un proceso de las plantas en algo que dos personas hacen juntas: guiar una semilla, elegir por dónde va el agua, abrir una flor con su peso. Un camino amarillo las une y la visita termina en la pérgola, donde la dupla retira su kit.",
      },
      blocks: [
        { type: "video", src: S("04-recorrido.mp4"), poster: S("04-recorrido.webp"), ratio: 16 / 9,
          alt: { en: "Walkthrough of Casa SOMA, animated in Blender.", es: "Recorrido por Casa SOMA, animado en Blender." },
          caption: { en: "Walkthrough of Casa SOMA · Blender.", es: "Recorrido por Casa SOMA · Blender." } },
        {
          type: "plan", src: S("04-planta.webp"), ratio: 2264 / 1600,
          alt: { en: "Aerial plan of Casa SOMA with the yellow route and its stations.", es: "Planta aérea de Casa SOMA con el camino amarillo y sus estaciones." },
          // x, y = posición del punto sobre la planta, en % del ancho y del alto (según las zonas del panel final).
          stations: [
            { n: "01", x: 18, y: 33, name: "Laberinto de la semilla", src: S("04-est-01.webp"),
              line: { en: "Tilt the maze together to guide the seed.", es: "Inclinen juntos el laberinto para guiar la semilla." } },
            { n: "02", x: 21, y: 13, name: "Suelo Vivo", src: S("04-est-02.webp"),
              line: { en: "Look through the windows at roots and soil life.", es: "Miren por las ventanas las raíces y la vida del suelo." } },
            { n: "03", x: 50, y: 13, name: "Riego", src: S("04-est-03.webp"),
              line: { en: "One pumps, the other opens valves, then swap.", es: "Uno bombea, el otro abre válvulas, y después cambian." } },
            { n: "04", x: 64, y: 46, name: "Canales", src: S("04-est-04.webp"),
              line: { en: "Each turns a wheel and follows the flow up the tree.", es: "Cada uno gira una rueda y sigue el flujo por el árbol." },
              note: { en: "The wheels are a game: plants do not pump.", es: "Las ruedas son un juego: las plantas no bombean." } },
            { n: "05", x: 35, y: 58, name: "Flor de Luz", src: S("04-est-05.webp"),
              line: { en: "Step on the two platforms to open the flower.", es: "Pisen las dos plataformas para abrir la flor." } },
            { n: "06", x: 19, y: 81, name: "Huerta Viva", src: S("04-est-06.webp"),
              line: { en: "One finds, the other looks closer with the lens.", es: "Uno encuentra, el otro mira de cerca con la lupa." } },
            { n: "07", x: 44, y: 87, name: "Polinizador", src: S("04-est-07.webp"),
              line: { en: "Pull two ropes to carry the pollen to the flower.", es: "Tiren de dos cuerdas para llevar el polen a la flor." } },
            { n: "—", x: 75, y: 82, name: "Pérgola", src: S("04-pergola.webp"),
              line: { en: "Rest, share what you found, take your kit home.", es: "Descansen, compartan lo que encontraron y llévense el kit." } },
          ],
        },
        { type: "gallery", caption: { en: "Casa SOMA, renders in Blender.", es: "Casa SOMA, renders en Blender." }, items: [
          { src: S("04-blender-0005.webp"), caption: { en: "Casa SOMA in Parque Agronomía", es: "Casa SOMA en Parque Agronomía" } },
          { src: S("04-blender-0062.webp"), caption: { en: "The whole route", es: "El recorrido completo" } },
          { src: S("04-blender-0001.webp"), caption: { en: "Entrance", es: "Entrada" } },
          { src: S("04-blender-0030.webp"), caption: { en: "01 · Laberinto de la semilla", es: "01 · Laberinto de la semilla" } },
          { src: S("04-blender-0035.webp"), caption: { en: "03 · Riego", es: "03 · Riego" } },
          { src: S("04-blender-0020.webp"), caption: { en: "04 · Canales", es: "04 · Canales" } },
          { src: S("04-blender-0010.webp"), caption: { en: "05 · Flor de Luz", es: "05 · Flor de Luz" } },
          { src: S("04-blender-0043.webp"), caption: { en: "05 · Flor de Luz, from above", es: "05 · Flor de Luz, vista superior" } },
          { src: S("04-blender-0045.webp"), caption: { en: "06 · Huerta Viva", es: "06 · Huerta Viva" } },
          { src: S("04-blender-0047.webp"), caption: { en: "07 · Polinizador", es: "07 · Polinizador" } },
          { src: S("04-blender-0014.webp"), caption: { en: "Secret entrance", es: "Entrada secreta" } },
          { src: S("04-blender-0013.webp"), caption: { en: "Pergola", es: "Pérgola" } },
          { src: S("04-blender-0050.webp"), caption: { en: "Pergola, resting area", es: "Pérgola, zona de descanso" } },
          { src: S("04-blender-0061.webp"), caption: { en: "Home kits", es: "Kits para llevar" } },
          { src: S("04-blender-0060.webp"), caption: { en: "Huerta Vínculo", es: "Huerta Vínculo" } },
        ] },
      ],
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
        { type: "mockup", src: S("05-catalogo-mockup.webp"), pagesPrefix: "05-catalogo-p",
          caption: { en: "Industrial catalogue, A5 · technical documentation, products coded by family.", es: "Catálogo industrial, A5 · documentación técnica, productos codificados por familia." },
          alt: { en: "Front and back cover of the SOMA industrial catalogue.", es: "Tapa y contratapa del catálogo industrial de SOMA." } },
        { type: "image", src: S("05-lamina-huertas-vinculo.webp"), ratio: 16 / 9, zoom: true,
          alt: { en: "Technical sheet of the Huertas Vínculo planters.", es: "Lámina técnica de los canteros de Huertas Vínculo." } },
        { type: "video", src: S("05-despiece.mp4"), poster: S("05-despiece.webp"), ratio: 16 / 9,
          alt: { en: "Exploded view of a SOMA piece.", es: "Despiece de una pieza de SOMA." } },
      ],
    },

    {
      id: "communication", n: "06",
      label: { en: "Communicating it", es: "Comunicarlo" },
      title: { en: "One piece for each moment.", es: "Una pieza para cada momento." },
      body: {
        en: "The identity — cut-paper illustration, dotted lines, a monospaced typeface and four blocks of colour — runs through every piece, and each piece has one job. The film invites people to come as a pair. After the visit, the game book, the fanzine and the growing logbook keep the conversation going and follow the plant at home or in the neighbourhood garden. The postcards bring people back.",
        es: "La identidad —ilustración de recorte, líneas punteadas, una tipografía monoespaciada y cuatro bloques de color— atraviesa todas las piezas, y cada pieza tiene una sola función. El audiovisual invita a venir de a dos. Después de la visita, la editorial de juegos, el fanzine y la bitácora de cultivo sostienen la conversación y acompañan a la planta, en casa o en el brote barrial. Las postales invitan a volver.",
      },
      blocks: [
        { type: "film", src: S("06-audiovisual.mp4"), poster: S("06-audiovisual.webp"), title: "Se buscan cómplices · 1:28",
          alt: { en: "SOMA film.", es: "Audiovisual de SOMA." } },
        { type: "mockup", src: S("06-editorial-mockup.webp"),
          caption: { en: "Game book · “This book is not read alone”: flaps, wheels and stickers for two readers.", es: "Editorial de juegos · «Este libro no se lee solo»: solapas, ruedas y stickers para dos lectores." },
          alt: { en: "Front and back cover of the SOMA game book.", es: "Tapa y contratapa de la editorial de juegos de SOMA." } },
        { type: "book", pages: pages("06-editorial-p", 50), cover: true, start: 1,
          alt: { en: "Game book, page", es: "Editorial de juegos, página" } },
        { type: "video", src: S("06-editorial-video.mp4"), poster: S("06-editorial-video.webp"), ratio: 16 / 9,
          alt: { en: "The game book in use.", es: "La editorial de juegos en uso." } },
        { type: "mockup", src: S("06-fanzine-mockup.webp"),
          caption: { en: "Fanzine Semilla · a fold-out guide to adopt a seed, look after it and record how it grows.", es: "Fanzine Semilla · una guía plegable para adoptar una semilla, cuidarla y registrar cómo crece." },
          alt: { en: "Fanzine Semilla, folded: front and back.", es: "Fanzine Semilla plegado: frente y dorso." } },
        { type: "accordion", prefixA: "06-fanzine-a-", prefixB: "06-fanzine-b-", title: "Fanzine Semilla", startOpen: true,
          alt: { en: "Fanzine Semilla, panel", es: "Fanzine Semilla, panel" } },
        { type: "mockup", src: S("06-bitacora-mockup.webp"), pagesPrefix: "06-bitacora-p",
          caption: { en: "Growing logbook · Coghlan station.", es: "Bitácora de cultivo · estación Coghlan." },
          alt: { en: "Front and back cover of the growing logbook.", es: "Tapa y contratapa de la bitácora de cultivo." } },
        { type: "gallery", cols: 2, caption: { en: "Postcards, front and back.", es: "Postales, frente y dorso." },
          items: pages("06-postal-", 8).map((src, i) => ({ src, alt: { en: `SOMA postcard ${i + 1}`, es: `Postal SOMA ${i + 1}` } })) },
        { type: "web", src: S("06-web.mp4"), poster: S("06-web.webp"), url: "",
          alt: { en: "Screen recording of the SOMA website.", es: "Grabación de la web de SOMA." } },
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
    { k: { en: "Team", es: "Equipo" }, v: "Eloísa Bosch, Manuela Herrán, Catalina Moran" },
    { k: { en: "Course", es: "Materia" }, v: { en: "Design Lab VIII · UTDT · 2026", es: "Laboratorio de Diseño VIII · UTDT · 2026" } },
  ],
  note: {
    en: "Some renders were generated or retouched with AI tools and are not photographs.",
    es: "Algunos renders se generaron o retocaron con herramientas de IA y no son fotografías.",
  },
};
