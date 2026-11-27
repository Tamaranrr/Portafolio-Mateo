// DATOS DE CONTACTO DE MATEO. Lo que se deje vacío simplemente no aparece en el sitio.
export const email = "Rojaslopezluismateo@gmail.com";

// Número con indicativo del país, solo dígitos. Ejemplo de formato: 57XXXXXXXXXX
export const whatsapp = "";
export const whatsappMensaje = "Hola Mateo, vi tu portafolio y quiero cotizar un proyecto.";

// Enlace completo de cada perfil (https://...)
export const redes = {
  Instagram: "",
  TikTok: "",
  Facebook: "",
  YouTube: "",
  Vimeo: "",
  LinkedIn: "",
};

// Videos y reel, de YouTube o Vimeo. Cada uno:
// { titulo: "Reel 2026", url: "https://...", vertical: false }
export const videos = [];

export const whatsappUrl = whatsapp
  ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMensaje)}`
  : "";
