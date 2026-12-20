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
        es: "Para la campaña en supermercados diseñé y animé tres líneas de anuncios display, cada una en cinco formatos, dentro del manual de marca de Thx!: el violeta, el logo con globo de diálogo y Montserrat. Todas piden una sola acción: buscar la cara de quien cosechó en el paquete, escanearla y conocer su sueño.",
      },
      blocks: [
        { type: "adset", title: "Each grape has a name", prefix: T("thx-each-grape-"), src: T("thx-each-grape-300x600.mp4") },
        { type: "adset", title: "Same aisle. Different grapes.", prefix: T("thx-same-aisle-"), src: T("thx-same-aisle-300x600.mp4") },
        { type: "adset", title: "One small choice. One big dream.", prefix: T("thx-one-small-choice-"), src: T("thx-one-small-choice-300x600.mp4") },
      ],
    },
  ],
};
