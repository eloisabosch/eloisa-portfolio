// ============================================================
//  CASO ARKÉ (/work/arke). Dos etapas:
//  - 01 Punto de partida: trabajo para la marca en 2025.
//  - 02 a 09: rebranding propio y conceptual de 2026. Sale del Figma "Arke".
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
      id: "start", n: "01",
      label: { en: "Starting point · 2025", es: "Punto de partida · 2025" },
      title: { en: "The launch explained the shoe.", es: "El lanzamiento explicaba la zapatilla." },
      body: {
        en: "In 2025 I designed Arké’s box, colour palette, social media and Kickstarter campaign. We spoke of nature, movement and origin: topographic lines on the box, a forest, “Back to the origin”. It worked for presenting the product, but it is also the territory where most barefoot brands already are. Looking at it a year later, what was missing was a point of view of its own.",
        es: "En 2025 diseñé la caja, la paleta de color, las redes y la campaña de Kickstarter de Arké. Hablábamos de naturaleza, movimiento y origen: líneas topográficas en la caja, un bosque, “Back to the origin”. Servía para presentar el producto, pero es también el territorio donde ya está la mayoría de las marcas barefoot. Al mirarlo un año después, lo que faltaba era un punto de vista propio.",
      },
      blocks: [
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("lanzamiento-caja.webp"), alt: { en: "Arké shoe box from the 2025 launch.", es: "Caja de Arké del lanzamiento de 2025." } },
          { src: I("arke-campana-bosque"), alt: { en: "Kickstarter campaign: Back to the origin, over a forest.", es: "Campaña de Kickstarter: Back to the origin, sobre un bosque." } },
          { src: I("arke-troquel-1"), alt: { en: "Box dieline.", es: "Troquel de la caja." } },
          { src: I("arke-troquel-2"), alt: { en: "Box dieline, second piece.", es: "Troquel de la caja, segunda pieza." } },
          { src: I("arke-campana-calle"), alt: { en: "Kickstarter campaign: Designed for your actual life.", es: "Campaña de Kickstarter: Designed for your actual life." } },
          { src: I("arke-campana-pasto"), alt: { en: "Kickstarter campaign: the logo over a woman in the woods.", es: "Campaña de Kickstarter: el logo sobre una mujer en el bosque." } },
        ] },
      ],
    },
    {
      id: "concept", n: "02",
      label: { en: "Concept", es: "Concepto" },
      title: { en: "Sell the feeling, not the shoe.", es: "Vender la sensación, no la zapatilla." },
      body: {
        en: "So I started again from a simpler question: why do people take their shoes off? Not for their health or to go back to nature. Because it feels good. That changes what the brand sells. The shoe stops being the promise and becomes what lets you keep feeling the ground when you can’t be barefoot. The whole project comes out of that sentence, even if it means a shoe brand asking you to take your shoes off.",
        es: "Entonces volví a empezar por una pregunta más simple: ¿por qué la gente se saca las zapatillas? No es por salud ni para volver a la naturaleza. Es porque se siente bien. Eso cambia lo que la marca vende. La zapatilla deja de ser la promesa y pasa a ser lo que te permite seguir sintiendo el suelo cuando no podés andar descalzo. Todo el proyecto sale de esa frase, aunque implique que una marca de zapatillas te pida que te las saques.",
      },
      blocks: [
        { type: "image", src: A("eslogan.webp"), alt: { en: "The slogan in white on blue: If you can go barefoot, go barefoot. If you can't, wear Arke.", es: "El eslogan en blanco sobre azul: If you can go barefoot, go barefoot. If you can't, wear Arke." } },
      ],
    },
    {
      id: "direction", n: "03",
      label: { en: "Direction", es: "Dirección" },
      title: { en: "First the ground, then the shoe.", es: "Primero el suelo, después la zapatilla." },
      body: {
        en: "I thought of someone who touches things in shops, walks home the long way and doesn’t call themselves an athlete. Someone who likes good objects and hates being sold to. For that person, a list of features is noise. Each piece starts with something they already know, like cold water, warm wood or a loud song, and lets the product arrive afterwards.",
        es: "Pensé en alguien que toca las cosas en los negocios, vuelve a su casa por el camino largo y no se define como deportista. Alguien a quien le gustan los buenos objetos y no le gusta que le vendan. Para esa persona, una lista de características es ruido. Cada pieza empieza por algo que ya conoce, como el agua fría, la madera tibia o una canción fuerte, y deja que el producto llegue después.",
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
      id: "voice", n: "04",
      label: { en: "Voice", es: "Voz" },
      title: { en: "Like a friend who is already outside.", es: "Como un amigo que ya está afuera." },
      body: {
        en: "If the brand invites instead of convincing, it can’t talk like an ad. I wrote a voice that suggests and leaves the decision to you: short sentences, one idea each, no promises of a new life. When it has to explain the shoe, it is useful and then it stops.",
        es: "Si la marca invita en lugar de convencer, no puede hablar como una publicidad. Escribí una voz que sugiere y te deja decidir: frases cortas, una idea por vez, sin promesas de una vida nueva. Cuando tiene que explicar la zapatilla, es útil y ahí termina.",
      },
      blocks: [
        { type: "image", src: A("sistema-voz.webp"), alt: { en: "Brand book: write this, not that. Arké's lines next to the clichés they replace.", es: "Libro de marca: escribí esto, no aquello. Las frases de Arké junto a los clichés que reemplazan." } },
      ],
    },
    {
      id: "execution", n: "05",
      label: { en: "Execution", es: "Ejecución" },
      title: { en: "You feel it before you read it.", es: "Se siente antes de leerse." },
      body: {
        en: "The identity had to work like the idea: physical, close and a little imperfect. That is why the images have grain and texture, the headlines are written by hand and there is always room around them. I gathered the decisions in a 46-page brand book, so that anyone can make a new piece without losing the idea.",
        es: "La identidad tenía que funcionar como la idea: física, cercana y un poco imperfecta. Por eso las imágenes tienen grano y textura, los títulos están escritos a mano y siempre hay aire alrededor. Reuní las decisiones en un libro de marca de 46 páginas, para que cualquiera pueda hacer una pieza nueva sin perder la idea.",
      },
      blocks: [
        { type: "gallery", cols: 4, fit: true, items: [
          { src: A("foto-paleta.webp"), alt: { en: "A swimmer coming up for air, in earth and sand tones.", es: "Una nadadora sale a respirar, en tonos tierra y arena." } },
          { src: A("foto-fotocopia.webp"), alt: { en: "The same photo as a black and white photocopy.", es: "La misma foto en fotocopia blanco y negro." } },
          { src: A("foto-fotocopia-marron.webp"), alt: { en: "The same photo as a brown photocopy.", es: "La misma foto en fotocopia marrón." } },
          { src: A("foto-escaner.webp"), alt: { en: "The same photo, stretched as if it moved on a scanner.", es: "La misma foto, corrida como si se moviera sobre un escáner." } },
        ] },
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("sistema-color.webp"), alt: { en: "Brand book: sky blue, earth, sand, paper and ink, with the job of each colour.", es: "Libro de marca: azul cielo, tierra, arena, papel y tinta, con la función de cada color." } },
          { src: A("sistema-tipografia.webp"), alt: { en: "Brand book: Hanken Grotesk for reading and Reenie Beanie for feeling.", es: "Libro de marca: Hanken Grotesk para leer y Reenie Beanie para sentir." } },
        ] },
        { type: "image", src: A("mockup-libro.webp"), alt: { en: "The brand book, open, next to its blue cover.", es: "El libro de marca abierto, junto a su tapa azul." } },
      ],
    },
    {
      id: "feed", n: "06",
      label: { en: "Social media", es: "Redes" },
      title: { en: "One shoe every nine posts.", es: "Una zapatilla cada nueve posts." },
      body: {
        en: "If the brand is about feeling, the feed can’t be a catalogue. I planned it as a rhythm: out of every nine posts, five are sensations, two are people, one is an invitation and only one is the shoe. With that logic I designed fifty-seven posts, twenty-eight stories and six reels.",
        es: "Si la marca habla de sentir, el feed no puede ser un catálogo. Lo pensé como un ritmo: de cada nueve posts, cinco son sensaciones, dos son personas, uno es una invitación y uno solo es la zapatilla. Con esa lógica diseñé cincuenta y siete posts, veintiocho historias y seis reels.",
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
      id: "web", n: "07",
      label: { en: "Website", es: "Web" },
      title: { en: "The shop comes after.", es: "La tienda viene después." },
      body: {
        en: "The home page opens by asking you to take them off. The product page follows the same logic: it explains the shoe through what was removed, the heel, the narrow front, the stiffness and the thickness, because what is left is your own foot. Thirteen pages on desktop and eight screens for the phone.",
        es: "La página de inicio empieza pidiéndote que te las saques. La del producto sigue la misma lógica: explica la zapatilla por lo que se le quitó, el taco, la punta angosta, la rigidez y el grosor, porque lo que queda es tu propio pie. Trece páginas para computadora y ocho pantallas para el celular.",
      },
      blocks: [
        { type: "web", url: "What is in it", src: A("web-what-is-in-it.mp4"), poster: A("web-what-is-in-it.webp"),
          alt: { en: "The “What is in it” page scrolling: the heel, the narrow front, the stiffness and the thickness.", es: "La página “What is in it” en movimiento: el taco, la punta angosta, la rigidez y el grosor." } },
      ],
    },
    {
      id: "box", n: "08",
      label: { en: "Packaging", es: "Packaging" },
      title: { en: "A box that asks you to try without.", es: "Una caja que te pide probar sin." },
      body: {
        en: "The box is where the idea is put to the test: you have the shoe in your hands and the first thing you read is an invitation to feel the floor first. Then you put them on and compare. Opening the box becomes the best demonstration of the product.",
        es: "La caja es donde la idea se pone a prueba: tenés la zapatilla en la mano y lo primero que leés es una invitación a sentir el piso antes. Después te la ponés y comparás. Abrir la caja pasa a ser la mejor demostración del producto.",
      },
      blocks: [
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("caja-1.webp"), alt: { en: "Blue lid: try without first.", es: "Tapa azul: try without first." } },
          { src: A("caja-3.webp"), alt: { en: "Lid with bare feet as a brown photocopy.", es: "Tapa con pies descalzos en fotocopia marrón." } },
          { src: A("caja-4.webp"), alt: { en: "Lid with a handwritten letter asking you to take your shoes off before opening.", es: "Tapa con una carta a mano que pide sacarse las zapatillas antes de abrir." } },
          { src: A("caja-2.webp"), alt: { en: "Brown lid with the logo in sand.", es: "Tapa marrón con el logo en arena." } },
        ] },
      ],
    },
    {
      id: "outside", n: "09",
      label: { en: "Outside", es: "Calle" },
      title: { en: "Catch people where they are standing.", es: "Encontrar a la gente donde está parada." },
      body: {
        en: "On the street the brand has a few seconds and an advantage: whoever is reading is already standing on something. Each poster carries one idea and one line, written for that moment. The flyers take the invitation further, to a walk or to trying the shoe with your eyes closed.",
        es: "En la calle la marca tiene pocos segundos y una ventaja: quien lee ya está parado sobre algo. Cada afiche lleva una idea y una frase, escrita para ese momento. Los flyers llevan la invitación más lejos, a una caminata o a probarse la zapatilla con los ojos cerrados.",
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
