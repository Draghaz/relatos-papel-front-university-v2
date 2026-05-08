const FORMATS = ["FÍSICO", "DIGITAL", "AMBOS"];

const TITLES = [
  "El bosque que olvidamos",
  "Cartas desde el norte",
  "Una habitación en penumbra",
  "Geografía del silencio",
  "Memorias de un farero",
  "El último tren a Lisboa",
  "Dunas y otros desiertos",
  "Pequeñas catástrofes",
  "Lecciones de invierno",
  "Variaciones sobre el mar",
  "El año en que cayó la luz",
  "Cuaderno de cosas perdidas",
  "Constelaciones domésticas",
  "Manual de errancias",
  "Una teoría del agua",
  "Crónica de los días lentos",
  "El alfabeto de los pájaros",
  "Notas a pie de mundo",
  "Atlas de hogueras",
  "El ruido y la quietud",
];

const AUTHORS = [
  "Lucía Ferrari",
  "Andreu Sastre",
  "Mariana Coll",
  "Tomás Iriarte",
  "Helena Vargas",
  "Joaquín Riera",
  "Renata Olmo",
  "Iván Brun",
  "Clara Mendizábal",
  "Fabio Casares",
  "Sara Pineda",
  "Diego Aragón",
  "Inés Saavedra",
  "Pablo Echeverría",
  "Camila Vidal",
  "Esteban Ruiz",
  "Valeria Ortuño",
  "Julián Andrade",
  "Lía Castaño",
  "Mateo Quiroga",
];

export const books = TITLES.map((title, index) => {
  const id = index + 1;
  return {
    id,
    title,
    author: AUTHORS[index],
    description: `${title} es una obra que transita entre la prosa íntima y la observación atenta del mundo cotidiano. Una lectura para detenerse.`,
    price: Number((12 + (id % 7) * 2.5).toFixed(2)),
    image: `https://picsum.photos/seed/relatos-${id}/800/1000`,
    category: id % 3 === 0 ? "Ensayo" : id % 2 === 0 ? "Ficción" : "Poesía",
    stock: 4 + (id % 9),
    rating: Number((3.6 + ((id * 7) % 13) / 10).toFixed(1)),
    format: FORMATS[id % 3],
    featured: id <= 4,
  };
});
