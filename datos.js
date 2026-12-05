/* ==========================================================================
   DATOS COMPARTIDOS — Editorial Juanita
   Aquí se cambian precios, canciones, textos y enlaces de todo el sitio.
   ========================================================================== */

// En GitHub Pages las imágenes se cargan desde la carpeta assets/ del mismo repositorio.
// En vista previa local se cargan desde la web publicada.
const A = location.hostname.endsWith("github.io")
  ? "assets/"
  : "https://juanitaeditorial.github.io/web/assets/";

const WA = "573193209422";
const IG = "https://www.instagram.com/unregalollamadojuanita/";
const IG_USUARIO = "@unregalollamadojuanita";
const waLink = texto => `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`;

const LIBROS = [
  {
    id: "carlo",
    nombre: "San Carlo Acutis",
    tema: "El joven de la Eucaristía y la tecnología",
    frase: "La Eucaristía es mi autopista hacia el Cielo.",
    img: "card-carlo-acutis.jpg",
    youtube: "6hUrtRrhpDg",
    color: "#E5484D",
    sinopsis: "La historia del joven Carlo Acutis, un chico que amaba la informática, los videojuegos y los paseos en bicicleta, y que usó su talento para ayudar a los demás. Muestra que la santidad es actual, alegre y cercana."
  },
  {
    id: "teresita",
    nombre: "Santa Teresa del Niño Jesús",
    tema: "La santa de las rosas y la ternura",
    frase: "Hacer las cosas más pequeñas con un amor inmensamente grande.",
    img: "card-teresita.jpg",
    youtube: "flVYL-0eA8g",
    color: "#E0607E",
    sinopsis: "El secreto del «caminito» de Santa Teresita: enseña a los niños que un gesto de bondad o una sonrisa regalada con cariño transforman el corazón."
  },
  {
    id: "padrepio",
    nombre: "San Padre Pío",
    tema: "Oración, paz y el ángel de la guarda",
    frase: "Reza, ten fe y no te preocupes. Dios cuida siempre de ti.",
    img: "card-padre-pio.jpg",
    youtube: "-YqTUc6JRz8",
    color: "#8B5E3C",
    sinopsis: "Las historias del Padre Pío y su amistad con su Ángel de la Guarda. Un libro lleno de paz que ayuda a los niños con sus miedos y les enseña el poder de la oración."
  },
  {
    id: "juanpablo",
    nombre: "San Juan Pablo II",
    tema: "El Papa peregrino, amigo de los niños",
    frase: "¡No tengáis miedo! Abrid las puertas del corazón al amor.",
    img: "card-juan-pablo-ii.jpg",
    youtube: "jhAt-GSIKnk",
    color: "#D4A017",
    sinopsis: "Los pasos del Papa más viajero de la historia: desde su juventud deportista en Polonia hasta sus viajes por más de 120 países, cantando y sonriendo con niños de todas las culturas."
  },
  {
    id: "laura",
    nombre: "Santa Laura Montoya",
    tema: "La primera santa de Colombia",
    frase: "Sembradora de fe, amor por la selva y las comunidades indígenas.",
    img: "card-laura-montoya.jpg",
    youtube: "rz5htQN34S0",
    color: "#2E9E5B",
    sinopsis: "Acompaña a la Madre Laura en sus travesías por la selva, llevando esperanza, educación y canciones alegres a los niños de las comunidades indígenas de Colombia."
  },
  {
    id: "martin",
    nombre: "San Martín de Porres",
    tema: "El amigo de los animalitos",
    frase: "La escoba de la humildad y el plato compartido con todos.",
    img: "card-martin-porres.jpg",
    youtube: "il22GlukD_0",
    color: "#1E8FCB",
    sinopsis: "Fray Martín, el santo de la escoba, que cuidaba a los enfermos y que con su ternura logró que el perro, el gato y el ratoncito comieran juntos del mismo plato sin pelear."
  },
  {
    id: "juana",
    nombre: "Santa Juana de Arco",
    tema: "La joven valiente que confió en Dios",
    frase: "Juana era pequeña y sintió miedo, pero dijo: «Con Dios, sí puedo».",
    img: "card-juana-arco.jpg",
    youtube: "oyvMS227L5Y",
    color: "#3D4DB7",
    nuevo: true,
    sinopsis: "La pastorcita de Domrémy que escuchó la voz de Dios y, con apenas diecisiete años, llevó esperanza a su país con su bandera blanca de Jesús. Nunca usó la espada para pelear: enseña a los niños que, de la mano de Dios, no hay miedo ni temor."
  },
  {
    id: "angel",
    nombre: "El Santo Ángel de la Guarda",
    tema: "El amigo que Dios te regaló para cuidarte",
    frase: "Ángel de mi guarda, dulce compañía, no me desampares ni de noche ni de día.",
    img: "card-angel-guarda.jpg",
    youtube: "doeIqV9fCg8",
    color: "#C9821A",
    nuevo: true,
    sinopsis: "Desde el día en que naciste, Dios puso a tu lado un ángel que te acompaña siempre: cuando juegas, cuando estudias, cuando tienes miedo y cuando duermes. Una historia tierna para que los niños conozcan a su mejor amigo invisible, aprendan a hablarle y recen con él cada día."
  }
];

const PRECIO_LIBRO = "$15.000";
