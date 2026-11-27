// Servicios de la página de inicio.
// image: ruta dentro de src/assets/ | ejemplos: página del portafolio con trabajos de ese servicio
// cotizar: debe coincidir con una opción de "¿Qué necesitas?" del formulario de contacto
export const servicios = [
  {
    title: "Fotografía de producto",
    description:
      "Fotos que dejan ver el material, el tamaño y el uso, para tu catálogo, tienda en línea y redes.",
    incluye: ["Fondo limpio para catálogo", "Producto en uso, con modelo", "Alimentos y bebidas"],
    image: "proyectos/producto/textiles/_IMG_8270-Editar.jpg",
    ejemplos: "proyectos/producto",
    cotizar: "Fotografía de producto",
  },
  {
    title: "Cobertura de eventos",
    description:
      "Bodas, quince años y celebraciones contadas completas, desde los preparativos hasta el baile.",
    incluye: ["Preparativos y retratos", "Ceremonia y fiesta", "Detalles y decoración"],
    image: "proyectos/eventos/bodas/_MG_5470.jpg",
    ejemplos: "proyectos/eventos",
    cotizar: "Cobertura de evento",
  },
  {
    title: "Retrato y foto comercial",
    description:
      "Retratos con intención para marcas, artistas y equipos: la luz y la actitud cuentan quién eres.",
    incluye: ["Estudio y luz dramática", "Moda y accesorios", "Retrato en tu lugar de trabajo"],
    image: "proyectos/retratos/optica/optica-02.jpg",
    ejemplos: "proyectos/retratos",
    cotizar: "Retrato",
  },
  {
    title: "Campañas publicitarias",
    description:
      "Un mismo mensaje y estilo en la calle y en pantalla, para que tu servicio se reconozca de lejos.",
    incluye: ["Publicidad exterior", "Piezas digitales y stickers", "Montajes para ver antes de imprimir"],
    image: "proyectos/diseno/campana/home-01-paradero.jpg",
    ejemplos: "proyectos/diseno?proyecto=p16",
    cotizar: "Campaña publicitaria",
  },
  {
    title: "Identidad de marca",
    description:
      "Logotipo, color y tipografía como un sistema que funciona igual en todos los puntos de contacto.",
    incluye: ["Logotipo y paleta", "Aviso, vinilo y empaques", "Menús, volantes y tarjetas"],
    image: "proyectos/diseno/marca/frilatto-05-vaso.jpg",
    ejemplos: "proyectos/diseno?proyecto=p15",
    cotizar: "Identidad de marca",
  },
  {
    title: "Diseño editorial",
    description:
      "Información densa convertida en publicaciones claras, ordenadas y agradables de leer.",
    incluye: ["Maquetación y retícula", "Infografías y diagramas", "Cartillas y libros extensos"],
    image: "proyectos/diseno/editoriales/1-vulnerabilidad-sismica-00.jpg",
    ejemplos: "proyectos/diseno?proyecto=p13",
    cotizar: "Diseño editorial",
  },
  {
    title: "Video y audiovisual",
    description:
      "Piezas en video para presentar tu marca, tu producto o tu evento en redes.",
    incluye: ["Presentación de marca o persona", "Piezas para redes"],
    image: "proyectos/retratos/color/sonido-03.jpg",
    ejemplos: "#videos",
    cotizar: "Video",
  },
];
