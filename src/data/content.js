// Contenido editable del sitio: testimonios, servicios, clientes y estadísticas.

// Solo testimonios reales y autorizados. Con la lista vacía, la sección no aparece.
// Cada uno: { quote: "...", name: "Nombre", role: "Cargo, Empresa" }
const reales = [];

// PENDIENTES DE CONFIRMAR con cada cliente: solo aparecen con "npm run dev".
// Cuando se confirmen, pasan a la lista "reales".
const pendientes = [
  {
    quote:
      "Mateo logró captar la esencia de nuestra marca y plasmarla en cada detalle. Sus fotografías y diseños le dieron una identidad visual mucho más atractiva y profesional. ¡Recomendamos totalmente su trabajo!",
    name: "Frilatto",
    role: "Identidad de marca (por confirmar)",
  },
  {
    quote:
      "Quedamos muy satisfechos con el trabajo de Mateo. Supo transmitir nuestros servicios de una manera clara y atractiva, con fotografías y diseños que reflejan muy bien lo que hacemos. Es muy creativo, atento y profesional.",
    name: "Home Solutions",
    role: "Campaña publicitaria (por confirmar)",
  },
  {
    quote:
      "Mateo consiguió mostrar nuestros productos de una forma diferente, moderna y llamativa. Las fotografías resaltan cada detalle y transmiten la personalidad de nuestra marca. Nos encantó el resultado y recomendamos mucho su trabajo.",
    name: "Óptica Krause",
    role: "Fotografía comercial (por confirmar)",
  },
  {
    quote:
      "Mateo tiene un talento especial para capturar momentos únicos. Supo transmitir las emociones, la alegría y cada detalle de nuestros eventos a través de sus fotografías. Nos dejó recuerdos increíbles que podremos conservar para siempre. ¡Un excelente fotógrafo!",
    name: "Bodas y quince años",
    role: "Cobertura de eventos (por confirmar)",
  },
  {
    quote:
      "Recomendamos a Mateo por su creatividad, compromiso y pasión por lo que hace. Es una persona que cuida los detalles, escucha las ideas de sus clientes y logra convertirlas en resultados increíbles. Sin duda, volveríamos a trabajar con él.",
    name: "Recomendación general",
    role: "Sobre el trabajo de Mateo (por confirmar)",
  },
];

export const testimonials = reales.length || !import.meta.env.DEV ? reales : pendientes;

export const services = [
  {
    index: "01",
    title: "Producción de video",
    description:
      "Desarrollo integral de proyectos audiovisuales: guion, dirección, rodaje y postproducción.",
  },
  {
    index: "02",
    title: "Dirección de fotografía",
    description:
      "Composición de luz e imagen para cine, publicidad y contenido de marca con identidad visual propia.",
  },
  {
    index: "03",
    title: "Edición y color",
    description:
      "Montaje narrativo, corrección de color y masterización de audio para entrega en cualquier formato.",
  },
  {
    index: "04",
    title: "Motion graphics",
    description:
      "Animación 2D/3D, títulos cinéticos y paquetes gráficos para broadcast, redes y eventos en vivo.",
  },
  {
    index: "05",
    title: "Identidad de marca",
    description:
      "Sistemas visuales completos: logotipo, tipografía, paleta y lineamientos de aplicación.",
  },
];

export const clients = [
  "SENA",
  "Frilatto",
  "Home Solutions",
  "Óptica Krause",
  "Mr. Drinks",
  "Paydeía",
  "GOK",
  "Lin Panadería",
  "Dulce Capricho",
  "Blade Studio",
  "Aura Studio",
  "Vital Blend",
  "Multiservicios Díaz",
  "Filir",
];

export const stats = [
  { value: "80+", label: "Fotografías publicadas" },
  { value: "14", label: "Marcas en el portafolio" },
  { value: "6", label: "Publicaciones editoriales" },
  { value: "467", label: "Páginas maquetadas" },
];
