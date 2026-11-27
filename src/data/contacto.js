// DATOS DE CONTACTO DE MATEO. Lo que se deje vacío simplemente no aparece en el sitio.
export const email = "Rojaslopezluismateo@gmail.com";

// Número con indicativo del país, solo dígitos.
export const whatsapp = "573014796602";
export const whatsappMensaje = "Hola Mateo, vi tu portafolio y quiero cotizar un proyecto.";

// Enlace completo de cada perfil (https://...)
export const redes = {
  "Instagram @mateo_f2206": "https://www.instagram.com/mateo_f2206/",
  "Instagram @smert_2206": "https://www.instagram.com/smert_2206/",
  TikTok: "https://www.tiktok.com/@smert7194",
  Facebook: "https://www.facebook.com/share/1FN2LwkbFG/",
};

// Videos y reel: YouTube, Vimeo, reels de Instagram o videos de TikTok. Cada uno:
// { titulo: "Reel 2026", url: "https://...", vertical: false }
export const videos = [
  { titulo: "Detrás de la cámara: quién es Mateo", url: "https://youtu.be/Kf0MlNQW8QQ" },
];

export const whatsappUrl = whatsapp
  ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMensaje)}`
  : "";
