// ============================================================
//  CASO THX (/work/thx). Caso breve: video de un sueño y anuncios display.
//  Textos en inglés (en) y español (es). Archivos: public/img/thx/.
//  Después de agregar archivos: node scripts/image-sizes.mjs
// ============================================================

const T = (name) => `/img/thx/${name}`;

export const thx = {
  hero: { video: T("thx-hero.mp4"), poster: T("thx-hero.webp") },

  sections: [
    {
      id: "dreams", n: "01",
      label: { en: "The dreams", es: "Los sueños" },
      title: { en: "70 farmworkers, 70 dreams.", es: "70 personas, 70 sueños." },
      body: {
        en: "I edited the videos in which farmworkers from Ica and Piura introduce themselves and share the dream they want to make come true, with English subtitles and the Thx! identity. Each video is reached by scanning the QR code on a pack of grapes. Here, one of them: Jarling, a process assistant, wants a laptop for his work and to help his daughter learn.",
        es: "Edité los videos en los que trabajadoras y trabajadores de Ica y Piura se presentan y cuentan el sueño que quieren cumplir, con subtítulos en inglés y la identidad de Thx!. A cada video se llega escaneando el QR de un paquete de uvas. Acá, uno de ellos: Jarling, asistente de procesos, quiere una computadora para su trabajo y para ayudar a su hija a aprender.",
      },
      blocks: [
        { type: "film", src: T("thx-dream-jarling.mp4"), poster: T("thx-dream-jarling.webp"), title: "Thx! Dreams · Jarling Núñez, Piura",
          alt: { en: "Thx! Dreams video: Jarling Núñez, Piura.", es: "Video de Thx! Dreams: Jarling Núñez, Piura." } },
      ],
    },
    {
      id: "display", n: "02",
      label: { en: "Display ads", es: "Anuncios display" },
      title: { en: "Look for the face on the label.", es: "Buscá la cara en la etiqueta." },
      body: {
        en: "For the campaign in stores I designed and animated three lines of display ads, each in five formats, within the Thx! brand book: the violet, the speech-bubble logo and Montserrat. They all ask for one simple action: find the farmworker's face on the pack, scan it and meet their dream.",
        es: "Para la campaña en supermercados diseñé y animé tres líneas de anuncios display, cada una en cinco formatos, dentro del manual de marca de Thx!: el violeta, el logo con globo de diálogo y Montserrat. Todas piden una sola acción: buscar la cara de quien cosechó en el paquete, escanearla y conocer su sueño. Los anuncios están en inglés, el idioma de la campaña.",
      },
      blocks: [
        { type: "adset", title: { en: "“Each grape has a name”", es: "«Each grape has a name»" }, prefix: T("thx-each-grape-"), src: T("thx-each-grape-300x600.mp4") },
        { type: "adset", title: { en: "“Same aisle. Different grapes.”", es: "«Same aisle. Different grapes.»" }, prefix: T("thx-same-aisle-"), src: T("thx-same-aisle-300x600.mp4") },
        { type: "adset", title: { en: "“One small choice. One big dream.”", es: "«One small choice. One big dream.»" }, prefix: T("thx-one-small-choice-"), src: T("thx-one-small-choice-300x600.mp4") },
      ],
    },
    {
      id: "carousels", n: "03",
      label: { en: "Meta Ads carousels", es: "Carruseles para Meta Ads" },
      title: { en: "One story in four cards.", es: "Una historia en cuatro tarjetas." },
      body: {
        en: "For Meta Ads I worked out the strategy, wrote the script and every line of copy, and designed two four-card carousels. The first one tells who is behind the grapes and how their dream reaches the cart; the second starts from the product and ends with an invitation to scan and say thanks. Each card also works as a single ad. I kept the brand's tone of hope and gratitude and stayed within its brand book: the violet, the speech-bubble logo, Montserrat and a handwritten typeface.",
        es: "Para Meta Ads pensé la estrategia, escribí el guion y todas las frases, y diseñé dos carruseles de cuatro tarjetas. El primero cuenta quién está detrás de las uvas y cómo su sueño llega hasta el carrito; el segundo parte del producto y termina en una invitación a escanear y agradecer. Cada tarjeta funciona también como anuncio suelto. Mantuve el tono de la marca, de esperanza y gratitud, dentro de su manual: el violeta, el logo con globo de diálogo, Montserrat y una letra manuscrita. Las piezas están en inglés, como la campaña.",
      },
      blocks: [
        { type: "carousel", title: { en: "Carousel A · The person", es: "Carrusel A · La persona" }, ratio: 4 / 5, items: [
          { src: T("thx-carrusel-a1.webp"), caption: { en: "1 · The person", es: "1 · La persona" } },
          { src: T("thx-carrusel-a2.webp"), caption: { en: "2 · Look for the face", es: "2 · Buscá la cara" } },
          { src: T("thx-carrusel-a3.webp"), caption: { en: "3 · From their hands to your cart", es: "3 · De sus manos a tu carrito" } },
          { src: T("thx-carrusel-a4.webp"), caption: { en: "4 · The impact", es: "4 · El impacto" } },
        ] },
        { type: "carousel", title: { en: "Carousel B · The grapes", es: "Carrusel B · Las uvas" }, ratio: 4 / 5, items: [
          { src: T("thx-carrusel-b1.webp"), caption: { en: "1 · Every bunch has a name", es: "1 · Cada racimo tiene un nombre" } },
          { src: T("thx-carrusel-b2.webp"), caption: { en: "2 · Sweet, crisp, and they do good", es: "2 · Dulces, crocantes y hacen bien" } },
          { src: T("thx-carrusel-b3.webp"), caption: { en: "3 · The dream, delivered", es: "3 · El sueño, cumplido" } },
          { src: T("thx-carrusel-b4.webp"), caption: { en: "4 · Your turn", es: "4 · Tu turno" } },
        ] },
      ],
    },
  ],
};
