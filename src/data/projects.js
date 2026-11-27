// Proyectos reales del productor. Se agregan uno por uno a medida que llegan las carpetas.
// "filtro" limita la página que abre la tarjeta a las piezas de ese proyecto
// (sin filtro se muestra la categoría completa).
// "image" acepta una URL completa o una ruta relativa dentro de src/assets/ (se optimiza en el build).
import { categories as categoryList } from "./categories.js";

export const categories = ["Todos", ...categoryList.map((c) => c.label)];

export const projects = [
  {
    id: "p18",
    filtro: { sub: "optica" },
    title: "Campaña Óptica Krause",
    category: "Retratos",
    client: "Óptica Krause",
    tags: ["Retrato comercial", "Moda", "Gafas"],
    description:
      "Cabello rojo, fondo oscuro y el aviso de neón encendido: fotos con actitud para que las gafas se quieran usar, no solo mirar en una vitrina.",
    image: "proyectos/retratos/optica/optica-01.jpg",
  },
  {
    id: "p14",
    filtro: { sub: "blanco-y-negro" },
    title: "Retratos: Luz y Carácter",
    category: "Retratos",
    client: "Serie de retrato",
    tags: ["Retrato", "Blanco y negro", "Iluminación"],
    description:
      "Una sola luz, sombras profundas y la cámara muy cerca. El resultado no es una foto de documento: es un rostro que sostiene la mirada y obliga a quedarse un segundo más.",
    image: "proyectos/retratos/blanco-y-negro/estudio-01.jpg",
  },
  {
    id: "p15",
    filtro: { files: "^frilatto-" },
    title: "Identidad: Frilatto",
    category: "Diseño",
    client: "Frilatto",
    tags: ["Marca", "Logotipo", "Aplicaciones"],
    description:
      "Personaje, logotipo y una paleta de rosa y verde que se mantienen iguales en el aviso, el vaso, la pared y el menú: una heladería que se reconoce desde la acera.",
    image: "proyectos/diseno/marca/frilatto-05-vaso.jpg",
  },
  {
    id: "p16",
    filtro: { sub: "campana" },
    title: "Campaña: Home Solutions",
    category: "Diseño",
    client: "Home Solutions",
    tags: ["Campaña", "Publicidad exterior", "Montaje"],
    description:
      "Amarillo y negro que se leen desde el otro lado de la calle: paradero, mupi y avisos que muestran de un vistazo qué se repara y a quién llamar.",
    image: "proyectos/diseno/campana/home-01-paradero.jpg",
  },
  {
    id: "p17",
    title: "Urbana: Luz de Ciudad",
    category: "Fotografía urbana",
    client: "Proyecto personal",
    tags: ["Arquitectura", "Calle", "Luz natural"],
    description:
      "La hora en que el sol vuelve dorada una fachada y deja el resto en sombra. Esperar ese momento convierte un edificio de todos los días en protagonista.",
    image: "proyectos/fotografia-urbana/01-iglesia.jpg",
  },
  {
    id: "p13",
    filtro: { sub: "editoriales" },
    title: "Diseño: Cartillas Técnicas SENA",
    category: "Diseño",
    client: "SENA (Servicio Nacional de Aprendizaje)",
    tags: ["Editorial", "Maquetación", "Infografía"],
    description:
      "Serie de seis cartillas técnicas de construcción y horticultura: de la investigación a la imprenta. Retícula, jerarquía tipográfica, infografías que explican la norma de un vistazo y un sistema visual constante que le da identidad a toda la colección.",
    image: "proyectos/diseno/editoriales/1-vulnerabilidad-sismica-00.jpg",
  },
  {
    id: "p10",
    filtro: { sub: "textiles" },
    title: "Producto: Textiles Artesanales",
    category: "Producto",
    client: "Marca de accesorios hechos a mano",
    tags: ["Producto", "Artesanía", "E-commerce"],
    description:
      "El collar sobre piel real y con luz lateral: así se ve el brillo de cada semilla y el color verdadero. Combinamos la prenda puesta, que da actitud y escala, con primeros planos del tejido y los remates para que se entienda el trabajo a mano y den ganas de comprarlo.",
    image: "proyectos/producto/textiles/_IMG_8270-Editar.jpg",
  },
  {
    id: "p19",
    filtro: { sub: "calzado" },
    title: "Producto: Botas",
    category: "Producto",
    client: "Marca de calzado",
    tags: ["Producto", "Calzado", "Catálogo"],
    description:
      "En pareja, mostrando perfil, suela y herrajes, sobre texturas que acompañan el material: la foto responde lo que el comprador preguntaría antes de probárselas.",
    image: "proyectos/producto/calzado/IMG_3851.jpg",
  },
  {
    id: "p11",
    filtro: { files: "^IMG_9(452|490|507)$" },
    title: "Producto: Bebidas Mr. Drinks",
    category: "Producto",
    client: "Mr. Drinks Company Bogotá",
    tags: ["Producto", "Bebidas", "Publicidad"],
    description:
      "Contraluz para encender el color, la salpicadura congelada en el aire y el vaso escarchado con el logo bien legible. Cada toma está calculada para que la bebida se vea fría, fresca y apetecible: una foto que da sed y se comparte sola.",
    image: "proyectos/producto/alimentos/IMG_9490.jpg",
  },
  {
    id: "p12",
    filtro: { sub: "mobiliario" },
    title: "Producto: Mobiliario Tallado",
    category: "Producto",
    client: "Taller de muebles en madera",
    tags: ["Producto", "Mobiliario", "Catálogo"],
    description:
      "Luz amplia y envolvente sobre fondo limpio, con una sombra suave que asienta la pieza en el piso. Un ángulo de tres cuartos le da volumen real y los primeros planos del relieve y el acabado a la cal explican, sin palabras, por qué vale lo que vale.",
    image: "proyectos/producto/mobiliario/4824.jpg",
  },
  {
    id: "p7",
    filtro: { sub: "quinces", files: "^IMG_0" },
    title: "Quince Años: Corona y Lila",
    category: "Eventos",
    client: "Fiesta de 15 años",
    tags: ["Quinceañera", "Retrato", "Decoración"],
    description:
      "El vestido, la corona y el salón encendido en lila y dorado. Del retrato en el jardín a la fiesta en la noche, para que esa versión de ella no se olvide nunca.",
    image: "proyectos/eventos/quinces/IMG_0341.jpg",
  },
  {
    id: "p20",
    filtro: { sub: "quinces", files: "^IMG_(5384|5413|5427|5429|5894|5984|6114)$" },
    title: "Quince Años: Confeti",
    category: "Eventos",
    client: "Fiesta de 15 años",
    tags: ["Quinceañera", "Preparación", "Fiesta"],
    description:
      "Los nervios mientras se arregla, la mesa de dulces lista y un abrazo bajo la lluvia de confeti: la fiesta contada desde antes de que empiece.",
    image: "proyectos/eventos/quinces/IMG_5894.jpg",
  },
  {
    id: "p9",
    filtro: { sub: "bodas", files: "^_MG_" },
    title: "Boda: Primer Baile",
    category: "Eventos",
    client: "Celebración de boda",
    tags: ["Boda", "Ceremonia", "Fiesta"],
    description:
      "Una boda no es una fiesta más: es una promesa. El nervio antes del sí, el abrazo de las dos familias, el primer baile ya como esposos. No fotografiamos el vestido ni el anillo, fotografiamos la certeza de un para siempre que van a querer volver a sentir.",
    image: "proyectos/eventos/bodas/_MG_5470.jpg",
  },
  {
    id: "p21",
    filtro: { sub: "bodas", files: "^IMG_" },
    title: "Boda: Rosas Blancas",
    category: "Eventos",
    client: "Celebración de boda",
    tags: ["Boda", "Pareja", "Detalles"],
    description:
      "La mesa antes de que lleguen los invitados, el ramo, las argollas y el baile hasta la noche. Los detalles y los abrazos que sostienen el recuerdo de ese día.",
    image: "proyectos/eventos/bodas/IMG_0126.jpg",
  },
];
