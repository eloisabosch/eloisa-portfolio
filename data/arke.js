// ============================================================
//  CASO ARKÉ (/work/arke). Dos etapas:
//  - 2026: rebranding propio, conceptual (secciones 01 a 09). Sale del Figma "Arke".
//  - 2025: trabajo para la marca: cajas, troqueles y campaña de Kickstarter (sección 10).
//  Archivos nuevos: public/img/arke/. Los de 2025 siguen en public/img/.
//  Solo se usan piezas cuyas fotos NO están marcadas "a reemplazar" en el Figma.
//  Después de agregar archivos: node scripts/image-sizes.mjs
// ============================================================

const A = (name) => `/img/arke/${name}`;
const I = (name) => `/img/${name}.webp`;

export const arke = {
  hero: { video: A("hero.mp4"), poster: A("hero.webp"), ratio: 4 / 3 }, // GIF "logo-on-photos" de Eloísa, pasado a video

  sections: [
    {
      id: "idea", n: "01",
      label: { en: "The idea", es: "La idea" },
      title: { en: "A shoe brand that asks you to take your shoes off first.", es: "Una marca de zapatillas que primero te pide que te las saques." },
      body: {
        en: "Barefoot shoe brands talk like doctors or like cavemen: they sell a cure, or a return to nature. Neither sounds like the reason people actually take their shoes off, which is that it feels good. That became the idea: feel it, now, with your body. We never say it that way. It shows up as cold tiles, wet grass, a loud song, the warm side of a rock. The slogan does the rest.",
        es: "Las marcas barefoot hablan como médicos o como cavernícolas: venden una cura o una vuelta a la naturaleza. Ninguna suena a la razón por la que la gente se saca las zapatillas, que es que se siente bien. De ahí salió la idea: sentir, ahora, con el cuerpo. Nunca lo decimos así. Aparece como baldosas frías, pasto mojado, una canción fuerte, el lado tibio de una piedra. El resto lo hace el eslogan: si podés ir descalzo, andá descalzo. Si no podés, usá Arké.",
      },
      blocks: [
        { type: "image", src: A("eslogan.webp"), alt: { en: "The slogan in white on blue: If you can go barefoot, go barefoot. If you can't, wear Arke.", es: "El eslogan en blanco sobre azul: If you can go barefoot, go barefoot. If you can't, wear Arke." } },
      ],
    },
    {
      id: "gesture", n: "02",
      label: { en: "One gesture", es: "Un solo gesto" },
      title: { en: "A handwritten line that walks onto the photo.", es: "Una frase a mano que camina sobre la foto." },
      body: {
        en: "It starts on the paper and steps onto the picture. It is the only trick in the system, and it is enough to recognise a piece without seeing the logo.",
        es: "Empieza en el papel y pisa la imagen. Es el único truco del sistema y alcanza para reconocer una pieza sin ver el logo.",
      },
      blocks: [
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("post-go-barefoot.webp"), alt: { en: "Post: the words Go barefoot cross from the paper onto a photo of bare feet over the water.", es: "Post: las palabras Go barefoot pasan del papel a una foto de pies descalzos sobre el agua." } },
          { src: A("post-bend-it.webp"), alt: { en: "Post: Bend it. It lets you. Two hands folding the shoe.", es: "Post: Bend it. It lets you. Dos manos doblan la zapatilla." } },
          { src: A("post-walk-like.webp"), alt: { en: "Post: Walk like nobody is waiting. The shoe mid-step, as a brown photocopy.", es: "Post: Walk like nobody is waiting. La zapatilla dando un paso, en fotocopia marrón." } },
        ] },
      ],
    },
    {
      id: "photos", n: "03",
      label: { en: "One way of looking", es: "Una sola mirada" },
      title: { en: "Four treatments, no more.", es: "Cuatro tratamientos, ni uno más." },
      body: {
        en: "I collected photos from many places and they all looked different. Four treatments made them one family: scanner, photocopy, brown photocopy and a palette pulled from the brand colours. I tried a blue one too. It was bad, so it went.",
        es: "Junté fotos de muchos lados y todas se veían distintas. Cuatro tratamientos las volvieron una familia: escáner, fotocopia, fotocopia marrón y una paleta sacada de los colores de la marca. También probé uno azul. Quedaba feo, así que se fue.",
      },
      blocks: [
        { type: "gallery", cols: 4, fit: true, items: [
          { src: A("foto-paleta.webp"), caption: { en: "Arké palette", es: "Paleta Arké" }, alt: { en: "A swimmer coming up for air, in earth and sand tones.", es: "Una nadadora sale a respirar, en tonos tierra y arena." } },
          { src: A("foto-fotocopia.webp"), caption: { en: "Photocopy", es: "Fotocopia" }, alt: { en: "The same photo as a black and white photocopy.", es: "La misma foto en fotocopia blanco y negro." } },
          { src: A("foto-fotocopia-marron.webp"), caption: { en: "Brown photocopy", es: "Fotocopia marrón" }, alt: { en: "The same photo as a brown photocopy.", es: "La misma foto en fotocopia marrón." } },
          { src: A("foto-escaner.webp"), caption: { en: "Scanner", es: "Escáner" }, alt: { en: "The same photo, stretched as if it moved on a scanner.", es: "La misma foto, corrida como si se moviera sobre un escáner." } },
        ] },
      ],
    },
    {
      id: "system", n: "04",
      label: { en: "The system", es: "El sistema" },
      title: { en: "Few parts, one job each.", es: "Pocas piezas, un trabajo cada una." },
      body: {
        en: "Five colours. Two typefaces: Hanken Grotesk to read, Reenie Beanie to feel. One grid, always from the left. And a voice that sounds like a friend who is already outside. It all lives in a 46-page brand book, with a checklist to use before publishing.",
        es: "Cinco colores. Dos tipografías: Hanken Grotesk para leer, Reenie Beanie para sentir. Una grilla, siempre desde la izquierda. Y una voz que suena a un amigo que ya está afuera. Todo vive en un libro de marca de 46 páginas, con una lista para revisar antes de publicar.",
      },
      blocks: [
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("sistema-color.webp"), alt: { en: "Brand book: sky blue, earth, sand, paper and ink, with the job of each colour.", es: "Libro de marca: azul cielo, tierra, arena, papel y tinta, con la función de cada color." } },
          { src: A("sistema-tipografia.webp"), alt: { en: "Brand book: Hanken Grotesk for reading and Reenie Beanie for feeling.", es: "Libro de marca: Hanken Grotesk para leer y Reenie Beanie para sentir." } },
          { src: A("sistema-voz.webp"), alt: { en: "Brand book: write this, not that. Handwritten lines next to the clichés they replace.", es: "Libro de marca: escribí esto, no aquello. Frases a mano junto a los clichés que reemplazan." } },
          { src: A("sistema-linea.webp"), alt: { en: "Brand book: one continuous blue line drawn around a runner.", es: "Libro de marca: una línea azul continua alrededor de un corredor." } },
        ] },
        { type: "image", src: A("mockup-libro.webp"), alt: { en: "The brand book, open, next to its blue cover.", es: "El libro de marca abierto, junto a su tapa azul." } },
      ],
    },
    {
      id: "feed", n: "05",
      label: { en: "Every day", es: "Todos los días" },
      title: { en: "Mostly sensations. Now and then, a shoe.", es: "Sobre todo sensaciones. Cada tanto, una zapatilla." },
      body: {
        en: "Fifty-seven posts, twenty-eight stories and six reels. Photo, one line, logo in the corner.",
        es: "Cincuenta y siete posts, veintiocho historias y seis reels. Una foto, una frase y el logo en la esquina.",
      },
      blocks: [
        { type: "carousel", title: { en: "Posts", es: "Posts" }, ratio: 3 / 4, items: [
          { src: A("post-take-them-off.webp"), alt: { en: "Take them off whenever you can.", es: "Take them off whenever you can." } },
          { src: A("post-one-more-block.webp"), alt: { en: "One more block. A runner on a crossing.", es: "One more block. Un corredor en un cruce." } },
          { src: A("post-loud-song.webp"), alt: { en: "Loud song, bare feet. Dancing legs on the grass.", es: "Loud song, bare feet. Piernas que bailan en el pasto." } },
          { src: A("post-with-your-hands.webp"), alt: { en: "With your hands. It tastes better. A woman biting an orange.", es: "With your hands. It tastes better. Una mujer muerde una naranja." } },
          { src: A("post-arke-low.webp"), alt: { en: "Arke Low, black: take them anywhere, take them off there.", es: "Arke Low, negra: take them anywhere, take them off there." } },
          { src: A("post-ten-seconds.webp"), alt: { en: "Ten seconds under. Then everything is loud again.", es: "Ten seconds under. Then everything is loud again." } },
          { src: A("post-the-city.webp"), alt: { en: "The city has a floor too.", es: "The city has a floor too." } },
          { src: A("post-slogan.webp"), alt: { en: "The slogan alone, sand on brown.", es: "El eslogan solo, arena sobre marrón." } },
        ] },
        { type: "reel", src: A("reel-same-shoe.mp4"), poster: A("reel-same-shoe.webp"),
          title: { en: "Same shoe", es: "Same shoe" },
          text: { en: "One of the six reels. The shoe stays still and the ground changes: rock, grass, puddle, street.", es: "Uno de los seis reels. La zapatilla queda quieta y cambia el piso: roca, pasto, charco, vereda." },
          alt: { en: "The same white shoe over rock, grass, a puddle and the street.", es: "La misma zapatilla blanca sobre roca, pasto, un charco y la vereda." } },
      ],
    },
    {
      id: "web", n: "06",
      label: { en: "The website", es: "La web" },
      title: { en: "What we took out.", es: "Lo que sacamos." },
      body: {
        en: "The product page explains the shoe by what it doesn’t have: the heel, the narrow front, the stiffness, the thickness. It is one of thirteen pages on desktop, with eight screens for the phone, all on the same grid.",
        es: "La página del producto explica la zapatilla por lo que no tiene: el taco, la punta angosta, la rigidez, el grosor. Es una de trece páginas para computadora, con ocho pantallas para el celular, todas con la misma grilla.",
      },
      blocks: [
        { type: "web", url: "What is in it", src: A("web-what-is-in-it.mp4"), poster: A("web-what-is-in-it.webp"),
          alt: { en: "The “What is in it” page scrolling: the heel, the narrow front, the stiffness and the thickness.", es: "La página “What is in it” en movimiento: el taco, la punta angosta, la rigidez y el grosor." } },
      ],
    },
    {
      id: "box", n: "07",
      label: { en: "The box", es: "La caja" },
      title: { en: "Try without first.", es: "Primero, probá sin." },
      body: {
        en: "The first thing you read with the shoe in your hands asks you to try without it. I designed eight boxes, four hang tags and sewn labels that say left and right in handwriting. These are six of the lids.",
        es: "Lo primero que leés con la zapatilla en la mano te pide que pruebes sin ella. Diseñé ocho cajas, cuatro etiquetas colgantes y etiquetas cosidas que dicen izquierda y derecha a mano. Estas son seis de las tapas.",
      },
      blocks: [
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("caja-1.webp"), alt: { en: "Blue lid: try without first.", es: "Tapa azul: try without first." } },
          { src: A("caja-3.webp"), alt: { en: "Lid with bare feet as a brown photocopy.", es: "Tapa con pies descalzos en fotocopia marrón." } },
          { src: A("caja-4.webp"), alt: { en: "Lid with a handwritten letter asking you to take your shoes off before opening.", es: "Tapa con una carta a mano que pide sacarse las zapatillas antes de abrir." } },
          { src: A("caja-2.webp"), alt: { en: "Brown lid with the logo in sand.", es: "Tapa marrón con el logo en arena." } },
          { src: A("caja-5.webp"), alt: { en: "Lid with photocopied grass and the logo in white.", es: "Tapa con pasto fotocopiado y el logo en blanco." } },
          { src: A("caja-6.webp"), alt: { en: "Lid with a runner drawn in one blue line: one more block.", es: "Tapa con un corredor dibujado en una línea azul: one more block." } },
        ] },
      ],
    },
    {
      id: "outside", n: "08",
      label: { en: "Outside", es: "Afuera" },
      title: { en: "One idea, one line.", es: "Una idea, una frase." },
      body: {
        en: "Posters that read from across the street. If a poster needs explaining, it becomes a flyer.",
        es: "Afiches que se leen desde la vereda de enfrente. Si un afiche necesita explicación, pasa a ser un flyer.",
      },
      blocks: [
        { type: "image", src: A("mockup-subte.webp"), alt: { en: "Blue poster in a tiled metro station: Your stop is a good place to start.", es: "Afiche azul en una estación de subte: Your stop is a good place to start." } },
        { type: "gallery", cols: 4, fit: true, items: [
          { src: A("afiche-we-move.webp"), alt: { en: "Poster: We run. We climb. We surf. We move.", es: "Afiche: We run. We climb. We surf. We move." } },
          { src: A("afiche-almost-nothing.webp"), alt: { en: "Poster: Almost nothing between you and the ground.", es: "Afiche: Almost nothing between you and the ground." } },
          { src: A("afiche-manifiesto.webp"), alt: { en: "Poster: In a world that numbs your senses, we choose to feel.", es: "Afiche: In a world that numbs your senses, we choose to feel." } },
          { src: A("mockup-bolsa.webp"), alt: { en: "Tote bag: nothing in here needs shoes.", es: "Bolsa: nothing in here needs shoes." } },
        ] },
        { type: "image", src: A("mockup-flyers.webp"), alt: { en: "Four flyers in blue, white, sand and brown.", es: "Cuatro flyers en azul, blanco, arena y marrón." } },
      ],
    },
    {
      id: "ai", n: "09",
      label: { en: "Working with AI", es: "Trabajar con IA" },
      title: { en: "I said no a lot.", es: "Dije que no muchas veces." },
      body: {
        en: "I brought the brief, the references and the taste. AI brought speed: it edited the photos with my recipe, laid out pieces, built the mockups in 3D and animated the reels. Several directions, a blue photo edit and most of the first copy ended up in the bin, and that is where the project got good.",
        es: "Yo puse el brief, las referencias y el criterio. La IA puso la velocidad: editó las fotos con mi receta, armó piezas, hizo los mockups en 3D y animó los reels. Varias direcciones, una edición azul y casi todos los primeros textos terminaron en la basura, y ahí fue cuando el proyecto se puso bueno.",
      },
      blocks: [],
    },
    {
      id: "launch", n: "10",
      label: { en: "2025 · The launch", es: "2025 · El lanzamiento" },
      title: { en: "Where it started: the box and the Kickstarter.", es: "De dónde viene: la caja y el Kickstarter." },
      body: {
        en: "Before the rebranding I worked on the brand’s launch. I designed the shoe boxes, defined the colour palette and led the design and strategy of its social media and its Kickstarter campaign, launched in July 2025. The box carries a topographic line pattern that I drew and took to production dielines. For the campaign I brought lines like “Designed for your actual life” onto the launch photography.",
        es: "Antes del rebranding trabajé en el lanzamiento de la marca. Diseñé las cajas, definí la paleta de color y llevé el diseño y la estrategia de las redes y de la campaña de Kickstarter, lanzada en julio de 2025. La caja lleva un patrón de líneas topográficas que dibujé y pasé a troqueles para producción. Para la campaña llevé frases como “Designed for your actual life” a la fotografía de lanzamiento.",
      },
      blocks: [
        { type: "image", src: I("arke1"), zoom: true, alt: { en: "Arké shoe box from the 2025 launch.", es: "Caja de Arké del lanzamiento de 2025." } },
        { type: "gallery", cols: 2, fit: true, items: [
          { src: I("arke-troquel-1"), alt: { en: "Box dieline.", es: "Troquel de la caja." } },
          { src: I("arke-troquel-2"), alt: { en: "Box dieline, second piece.", es: "Troquel de la caja, segunda pieza." } },
          { src: I("arke-campana-calle"), alt: { en: "Kickstarter campaign piece on the street.", es: "Pieza de la campaña de Kickstarter en la calle." } },
          { src: I("arke-campana-pasto"), alt: { en: "Kickstarter campaign piece on the grass.", es: "Pieza de la campaña de Kickstarter en el pasto." } },
        ] },
      ],
    },
  ],

  credits: [
    { k: { en: "Creative direction and design", es: "Dirección creativa y diseño" }, v: { en: "Eloísa Bosch, with AI", es: "Eloísa Bosch, con IA" } },
    { k: { en: "Logo and shoe", es: "Logo y zapatilla" }, v: { en: "Arké", es: "Arké" } },
  ],
  note: {
    en: "The 2026 rebranding is a concept project, not commissioned. Mockups are 3D renders. Some photos are references used to test the art direction and are not Arké’s.",
    es: "El rebranding de 2026 es un proyecto conceptual, no encargado. Los mockups son renders en 3D. Algunas fotos son referencias para probar la dirección de arte y no son de Arké.",
  },
};
