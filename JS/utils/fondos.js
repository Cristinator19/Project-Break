// Añadir su nombre con la extensión.
const fondos = [
  "galaxia.webp",
  "galaxia2.webp",
  "galaxia3.webp",
  "galaxia4.webp",
  "galaxia5.webp",
  "galaxia6.webp",
  "nebulosa.webp",
  "nebulosa2.webp",
  "nebulosa3.webp",
  "nebulosa4.webp",
  "nebulosa5.webp",
  "planets.webp",
  "planets2.webp",
  "planets3.webp",
  "planets4.webp",
  "planets5.webp"
];

let fondoActual;

export default function cambiarFondo() {
  // Excluyo el fondo visible para que cada cambio se note.
  const disponibles = fondos.filter(fondo => fondo !== fondoActual);
  const indice = Math.floor(Math.random() * disponibles.length);
  fondoActual = disponibles[indice];

  // El navegador resuelve esta ruta desde la página HTML.
  document.body.style.backgroundImage = `url("./img/fondos/${fondoActual}")`;
}
