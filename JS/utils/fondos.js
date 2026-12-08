// Al añadir una foto a img/fondos, incluye aquí su nombre con la extensión.
const fondos = [
  "galaxia.jpg",
  "galaxia2.jpg",
  "galaxia3.jpg",
  "galaxia4.jpg",
  "galaxia5.jpg",
  "galaxia6.jpg",
  "nebulosa.jpg",
  "nebulosa2.jpg",
  "nebulosa3.jpg",
  "nebulosa4.jpg",
  "nebulosa5.jpg",
  "planets.jpg",
  "planets2.jpg",
  "planets3.jpg",
  "planets4.jpg",
  "planets5.jpg"
];

let fondoActual;

export default function cambiarFondo() {
  // Excluimos el fondo visible para que cada cambio se note.
  const disponibles = fondos.filter(fondo => fondo !== fondoActual);
  const indice = Math.floor(Math.random() * disponibles.length);
  fondoActual = disponibles[indice];

  // El navegador resuelve esta ruta desde la página HTML.
  document.body.style.backgroundImage = `url("./img/fondos/${fondoActual}")`;
}
