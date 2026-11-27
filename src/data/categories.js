// Categorías de proyectos del portafolio (usadas en el slider del Hero y en /proyectos/[slug]).
export const categories = [
  {
    slug: "fotografia-urbana",
    label: "Fotografía urbana",
    description:
      "La ciudad y lo que la rodea, esperando la luz precisa: el sol de la tarde encendiendo una torre, un farol que sostiene toda la noche, las nubes recortando un campanario. Encuadres que hacen mirar dos veces lugares por los que se pasa a diario.",
  },
  {
    slug: "producto",
    label: "Producto",
    description:
      "Fotografía de producto pensada para vender: cada toma se construye para que quien la ve sienta el material, entienda el tamaño y se imagine usándolo. Luz, fondo y encuadre trabajan juntos para que el producto se vea deseable antes de leer una sola palabra.",
    subcategories: [
      {
        slug: "textiles",
        label: "Textiles",
        description:
          "Un accesorio artesanal se compra cuando el cliente ya se imagina llevándolo puesto. Por eso lo fotografiamos sobre piel real y con luz lateral suave: así se ve el brillo de cada semilla, el tejido de la mochila y el color exacto, sin filtros que engañen. Alternamos la prenda puesta, que da escala y actitud, con primeros planos de la trama, los remates y los herrajes, para que se entienda el trabajo hecho a mano y el valor detrás del precio.",
      },
      {
        slug: "calzado",
        label: "Calzado",
        description:
          "Una bota se elige por la horma, la suela y el acabado. La fotografiamos en pareja, mostrando perfil y frente, sobre piedra, madera o pelo: texturas que acompañan el material y ayudan a imaginar con qué usarla.",
      },
      {
        slug: "alimentos",
        label: "Alimentos",
        description:
          "Una bebida entra por los ojos antes que por la boca. Trabajamos con contraluz para encender el color del líquido, congelamos el instante de la salpicadura y el vaso escarchado, y cuidamos que el hielo, la fruta y la espuma se vean en su punto exacto. El logo queda legible y bien puesto, el fondo con brillos suaves suma frescura sin robar protagonismo: el resultado es una foto que da sed y se comparte sola.",
      },
      {
        slug: "mobiliario",
        label: "Mobiliario",
        description:
          "Un mueble se compra cuando el cliente ya lo ubicó en su casa. Lo fotografiamos con luz amplia y envolvente que describe la madera tallada tal cual es, sobre fondo limpio y con una sombra suave que lo asienta en el piso. Elegimos un ángulo de tres cuartos que da volumen y proporción real, y acercamos los detalles (el relieve, las uniones, el acabado a la cal) que explican por qué esta pieza vale lo que vale.",
      },
    ],
  },
  {
    slug: "eventos",
    label: "Eventos",
    description:
      "Cobertura de bodas, quince años y celebraciones familiares: retratos, ediciones y momentos espontáneos pensados para guardar la nostalgia, la alegría y la elegancia de cada fiesta.",
    subcategories: [
      { slug: "bodas", label: "Bodas" },
      { slug: "quinces", label: "Quinces" },
    ],
  },
  {
    slug: "diseno",
    label: "Diseño",
    description:
      "Diseño gráfico de principio a fin: investigación, maquetación, sistema visual y estrategia. Publicaciones técnicas, piezas publicitarias y campañas donde la información compleja se vuelve clara, ordenada y agradable de leer.",
    subcategories: [
      {
        slug: "editoriales",
        label: "Editoriales",
        description:
          "Publicaciones que empiezan en la investigación y terminan en la imprenta. Se define una retícula y una jerarquía tipográfica que ordenan capítulos, figuras y tablas; se diseñan infografías y diagramas que explican un procedimiento técnico de un vistazo, y un sistema visual constante (color, íconos, portada ilustrada) que le da identidad a toda la colección. Estrategia editorial para que un manual denso se lea fácil y den ganas de hojearlo.",
      },
      {
        slug: "marca",
        label: "Marca",
        description:
          "Una marca se reconoce antes de leerse. Logotipo, color y tipografía se construyen como un sistema y se prueban donde va a vivir: el aviso de la calle, el vinilo de la pared, la tarjeta y el vaso que el cliente tiene en la mano.",
      },
      {
        slug: "publicitarios",
        label: "Publicitarios",
        description:
          "Menús, volantes, etiquetas y fichas técnicas que ordenan la información para que se decida rápido: producto grande y apetecible, jerarquía clara y precios o datos fáciles de encontrar.",
      },
      {
        slug: "campana",
        label: "Campaña",
        description:
          "Campaña para Home Solutions: un mismo lenguaje de amarillo y negro aplicado a paradero, mupi, avisos, piezas digitales y sticker, para que el servicio se identifique de lejos y se recuerde.",
      },
    ],
  },
  {
    slug: "retratos",
    label: "Retratos",
    description:
      "Retratos con intención: la luz decide qué se revela y qué se queda en sombra, para que cada persona se vea con carácter propio.",
    subcategories: [
      {
        slug: "optica",
        label: "Óptica Krause",
        description:
          "Retrato comercial para vender gafas: la montura es la protagonista y la persona le pone actitud. Primeros planos para ver el modelo y planos abiertos con el aviso de la óptica para que la marca quede en la foto.",
      },
      {
        slug: "blanco-y-negro",
        label: "Blanco y negro",
        description:
          "Sin color que distraiga, quedan la mirada, la piel y el gesto. Luz lateral dura, sombras profundas, reflejos y encuadres muy cerrados que convierten un rostro en una emoción.",
      },
      {
        slug: "color",
        label: "Color",
        description:
          "El color cuenta el contexto: la luz cálida de un estudio de sonido, el oficio en las manos o un fondo gráfico que acompaña el perfil.",
      },
    ],
  },
  {
    slug: "fotografia-detalle",
    label: "Fotografía a detalle",
    description:
      "Lo que se decide en centímetros: las argollas, el tejido, la salsa cayendo, el pétalo. Primeros planos que hacen sentir la textura y dan ganas de tocar, probar o comprar.",
  },
];
