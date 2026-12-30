// ============================================================
//  CASO ARKÉ (/work/arke). Dos etapas:
//  Es un caso de estudio (cómo se pensó), no un manual de marca: cada sección = un problema y una decisión.
//  - 01 Punto de partida: trabajo para la marca en 2025.
//  - 02 a 07: rebranding propio y conceptual de 2026.
//  Archivos nuevos: public/img/arke/. Los de 2025 siguen en public/img/.
//  Solo piezas aprobadas por Eloísa (capturas del 30/12) y que siguen en el Figma "Arke".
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
        en: "In 2025 I designed Arké’s box, colour palette, social media and Kickstarter campaign. We spoke of nature, movement and origin. It worked for presenting the product, but it is also the territory where most barefoot brands already are. Looking at it a year later, what was missing was a point of view of its own.",
        es: "En 2025 diseñé la caja, la paleta de color, las redes y la campaña de Kickstarter de Arké. Hablábamos de naturaleza, movimiento y origen. Servía para presentar el producto, pero es también el territorio donde ya está la mayoría de las marcas barefoot. Al mirarlo un año después, lo que faltaba era un punto de vista propio.",
      },
      blocks: [
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("lanzamiento-caja.webp"), alt: { en: "Arké shoe box from the 2025 launch.", es: "Caja de Arké del lanzamiento de 2025." } },
          { src: I("arke-campana-bosque"), alt: { en: "Kickstarter campaign: Back to the origin, over a forest.", es: "Campaña de Kickstarter: Back to the origin, sobre un bosque." } },
          { src: I("arke-troquel-1"), alt: { en: "Box dieline.", es: "Troquel de la caja." } },
          { src: I("arke-campana-calle"), alt: { en: "Kickstarter campaign: Designed for your actual life.", es: "Campaña de Kickstarter: Designed for your actual life." } },
        ] },
      ],
    },
    {
      id: "concept", n: "02",
      label: { en: "The idea", es: "La idea" },
      title: { en: "Why do people take their shoes off?", es: "¿Por qué la gente se saca las zapatillas?" },
      body: {
        en: "Not for their health, or to go back to nature. Because it feels good. That answer changed what the brand sells: the shoe stops being the promise and becomes what lets you keep feeling the ground when you can’t be barefoot. It also led me to a risky sentence for a shoe brand, and I decided to build everything on it: if you can go barefoot, go barefoot. If you can’t, wear Arké.",
        es: "No es por salud ni para volver a la naturaleza. Es porque se siente bien. Esa respuesta cambió lo que la marca vende: la zapatilla deja de ser la promesa y pasa a ser lo que te permite seguir sintiendo el suelo cuando no podés andar descalzo. También me llevó a una frase arriesgada para una marca de zapatillas, y decidí construir todo sobre ella: si podés andar descalzo, andá descalzo. Si no podés, usá Arké.",
      },
      blocks: [
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("post-floor.webp"), alt: { en: "Post: When did you last feel the floor?", es: "Post: When did you last feel the floor?" } },
          { src: A("post-come-back.webp"), alt: { en: "Post: Come back to your feet.", es: "Post: Come back to your feet." } },
          { src: A("post-take-them-off.webp"), alt: { en: "Post: Take them off whenever you can.", es: "Post: Take them off whenever you can." } },
        ] },
      ],
    },
    {
      id: "direction", n: "03",
      label: { en: "Who it talks to", es: "A quién le habla" },
      title: { en: "The competition isn’t another shoe. It’s being somewhere else.", es: "La competencia no es otra zapatilla. Es estar en otra parte." },
      body: {
        en: "I didn’t think of athletes. I thought of someone who spends the day in their head, touches things in shops and hates being sold to. A list of features means nothing to that person. A reminder does. So the brand doesn’t start with the product: it starts with something they already know, like cold grass or the window of a train, and lets the shoe arrive afterwards.",
        es: "No pensé en deportistas. Pensé en alguien que pasa el día en su cabeza, toca las cosas en los negocios y no quiere que le vendan. A esa persona una lista de características no le dice nada. Un recordatorio, sí. Por eso la marca no empieza por el producto: empieza por algo que ya conoce, como el pasto frío o la ventana de un tren, y deja que la zapatilla llegue después.",
      },
      blocks: [
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("post-somewhere-else.webp"), alt: { en: "Post: You were somewhere else all day.", es: "Post: You were somewhere else all day." } },
          { src: A("post-cold-grass.webp"), alt: { en: "Post: Cold grass, warm sun.", es: "Post: Cold grass, warm sun." } },
          { src: A("post-look-down.webp"), alt: { en: "Post: Look down. That is where you are.", es: "Post: Look down. That is where you are." } },
        ] },
      ],
    },
    {
      id: "image", n: "04",
      label: { en: "From idea to image", es: "De la idea a la imagen" },
      title: { en: "If the brand is about feeling, looking at it has to feel like something.", es: "Si la marca habla de sentir, mirarla tiene que sentirse." },
      body: {
        en: "I chose moments of contact and got as close as I could: skin, water, rock, a body in motion. Nobody poses and nobody looks at the camera, because the person looking has to be able to put themselves there. The words come in the same way, short and handwritten, like a note someone left you.",
        es: "Elegí momentos de contacto y me acerqué todo lo posible: piel, agua, roca, un cuerpo en movimiento. Nadie posa ni mira a cámara, porque quien mira tiene que poder ponerse en ese lugar. Las palabras entran igual, cortas y a mano, como una nota que alguien te dejó.",
      },
      blocks: [
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("post-breathe.webp"), alt: { en: "Post: Breathe in. It smells like rain.", es: "Post: Breathe in. It smells like rain." } },
          { src: A("post-loud-song.webp"), alt: { en: "Post: Loud song, bare feet.", es: "Post: Loud song, bare feet." } },
          { src: A("post-hold-on.webp"), alt: { en: "Post: Hold on with your toes.", es: "Post: Hold on with your toes." } },
          { src: A("post-still-wet.webp"), alt: { en: "Post: Still wet.", es: "Post: Still wet." } },
          { src: A("post-go-in.webp"), alt: { en: "Post: Go in.", es: "Post: Go in." } },
          { src: A("post-did-you-feel.webp"), alt: { en: "Post: Did you feel that?", es: "Post: Did you feel that?" } },
        ] },
      ],
    },
    {
      id: "feed", n: "05",
      label: { en: "Social media", es: "Redes" },
      title: { en: "An account that asks you to close the app.", es: "Una cuenta que te pide cerrar la app." },
      body: {
        en: "There was a contradiction to solve: how does a brand that wants you outside live on a screen? I used the feed as an invitation instead of a catalogue. Out of every nine posts, only one is about the shoe. The stories ask, suggest a walk or say good night, and they work if you put the phone down.",
        es: "Había una contradicción para resolver: ¿cómo vive en una pantalla una marca que te quiere afuera? Usé el feed como invitación y no como catálogo. De cada nueve posts, uno solo habla de la zapatilla. Las historias preguntan, proponen una caminata o dan las buenas noches, y funcionan si dejás el teléfono.",
      },
      blocks: [
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("ig-perfil.webp"), alt: { en: "Arké’s Instagram profile.", es: "Perfil de Instagram de Arké." } },
          { src: A("ig-post.webp"), alt: { en: "Post open on Instagram: Go barefoot.", es: "Post abierto en Instagram: Go barefoot." } },
          { src: A("ig-historia.webp"), alt: { en: "Story on Instagram: Close this. Go outside.", es: "Historia en Instagram: Close this. Go outside." } },
        ] },
        { type: "gallery", cols: 4, fit: true, items: [
          { src: A("historia-encuesta.webp"), alt: { en: "Story: Grass or sand?", es: "Historia: Grass or sand?" } },
          { src: A("historia-pregunta.webp"), alt: { en: "Story: Where did you last go barefoot?", es: "Historia: Where did you last go barefoot?" } },
          { src: A("historia-caminata.webp"), alt: { en: "Story: Walk with us.", es: "Historia: Walk with us." } },
          { src: A("historia-buenas-noches.webp"), alt: { en: "Story: Good night. Socks off too.", es: "Historia: Good night. Socks off too." } },
        ] },
      ],
    },
    {
      id: "box", n: "06",
      label: { en: "The product in your hands", es: "El producto en la mano" },
      title: { en: "The best demo is trying without.", es: "La mejor demostración es probar sin." },
      body: {
        en: "The box and the tags are the only moment when the brand has the person and the shoe in the same place. Instead of listing benefits, I used them to propose an experiment: feel the floor first, then put them on and compare. The tag asks you to take it off soon. The product makes its own case.",
        es: "La caja y las etiquetas son el único momento en que la marca tiene a la persona y a la zapatilla en el mismo lugar. En vez de enumerar beneficios, las usé para proponer un experimento: primero sentí el piso, después ponételas y compará. La etiqueta te pide que te la saques pronto. El producto se defiende solo.",
      },
      blocks: [
        { type: "image", src: A("mockup-etiquetas.webp"), alt: { en: "Five hang tags on strings: take me off soon, rock, walk on something today.", es: "Cinco etiquetas colgantes: take me off soon, rock, walk on something today." } },
        { type: "gallery", cols: 2, fit: true, items: [
          { src: A("caja-1.webp"), alt: { en: "Blue lid: try without first.", es: "Tapa azul: try without first." } },
          { src: A("caja-3.webp"), alt: { en: "Lid with bare feet.", es: "Tapa con pies descalzos." } },
          { src: A("caja-4.webp"), alt: { en: "Lid with a handwritten letter asking you to take your shoes off before opening.", es: "Tapa con una carta a mano que pide sacarse las zapatillas antes de abrir." } },
          { src: A("caja-8.webp"), alt: { en: "Brown lid with the slogan.", es: "Tapa marrón con el eslogan." } },
        ] },
      ],
    },
    {
      id: "outside", n: "07",
      label: { en: "On the street", es: "En la calle" },
      title: { en: "Whoever reads it is already standing on something.", es: "Quien lo lee ya está parado sobre algo." },
      body: {
        en: "That is the advantage of a street poster for this brand: the ground is right there. Each one carries a single idea and is written for the place where it is read. In the metro, your stop is a good place to start.",
        es: "Esa es la ventaja de un afiche en la calle para esta marca: el suelo está ahí. Cada uno lleva una sola idea y está escrito para el lugar donde se lee. En el subte, tu parada es un buen lugar para empezar.",
      },
      blocks: [
        { type: "image", src: A("mockup-subte.webp"), alt: { en: "Blue poster in a tiled metro station: Your stop is a good place to start.", es: "Afiche azul en una estación de subte: Your stop is a good place to start." } },
        { type: "gallery", cols: 3, fit: true, items: [
          { src: A("afiche-letras.webp"), alt: { en: "Poster with warped letters: We run, we climb, we surf, we move.", es: "Afiche con letras deformadas: We run, we climb, we surf, we move." } },
          { src: A("afiche-roca.webp"), alt: { en: "Poster: a figure hangs from a sand-coloured block over the rock.", es: "Afiche: una figura cuelga de un bloque color arena sobre la roca." } },
          { src: A("afiche-dos-fotos.webp"), alt: { en: "Poster with two photos: a face and dancing legs.", es: "Afiche con dos fotos: una cara y piernas que bailan." } },
        ] },
      ],
    },
  ],

  credits: [
    { k: { en: "Creative direction and design", es: "Dirección creativa y diseño" }, v: { en: "Eloísa Bosch, with AI", es: "Eloísa Bosch, con IA" } },
    { k: { en: "Logo and shoe", es: "Logo y zapatilla" }, v: { en: "Arké", es: "Arké" } },
  ],
  note: {
    en: "The 2026 rebranding is a concept project, not commissioned. Mockups are 3D renders and the numbers on the Instagram screens are examples. Some photos are references used to test the art direction and are not Arké’s.",
    es: "El rebranding de 2026 es un proyecto conceptual, no encargado. Los mockups son renders en 3D y los números de las pantallas de Instagram son de ejemplo. Algunas fotos son referencias para probar la dirección de arte y no son de Arké.",
  },
};
