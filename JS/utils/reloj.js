import crearIconoTarjeta from "./iconoTarjeta.js";

function obtenerFrase(ahora) {
  // Paso todo a minutos para distinguir, por ejemplo, las 07:00 de las 07:01.
  const minutos = ahora.getHours() * 60 + ahora.getMinutes();

  switch (true) {
    case minutos <= 7 * 60 && minutos >= 1:
      return "Son horas de vampiro: si sigues despierto, es que el bug ganó.";

    case minutos <= 12 * 60:
      return "Primero el almuerzo, luego el git commit. Nunca al revés.";

    case minutos <= 14 * 60:
      return "Antes de abrir otra pestaña, abre la nevera. El código puede esperar.";

    case minutos <= 16 * 60:
      return "Si te quedas dormido sobre el teclado, que al menos sea un salto de línea.";

    case minutos <= 18 * 60:
      return "La tarde es joven, pero tu taza de café pide refuerzos.";

    case minutos <= 22 * 60:
      return "¡Es una trampa! Hacer más horas extra rara vez sale bien.";

    default:
      // Cubre desde las 22:01 (1321 min) hasta las 23:59 (1439 min) y las 00:00 (0 min)
      return "Guardando partida... No apagues el sistema todavía. Mañana será otro día con nuevos bugs por descubrir.";
  }
}

export default function iniciarReloj() {
  // Busco el contenedor del reloj y salgo si no existe en la página actual.
  const tarjeta = document.querySelector("#reloj");
  if (!tarjeta) return;

  // Uso h1 si es la página principal del reloj y h2 si va insertado en otra vista.
  const vistaCompleta = document.body.dataset.pagina === "reloj";
  const titulo = document.createElement(vistaCompleta ? "h1" : "h2");
  titulo.appendChild(crearIconoTarjeta("Reloj", "reloj"));

  // Creo los elementos donde irán la hora y la fecha.
  const hora = document.createElement("time");
  hora.id = "hora";

  const fecha = document.createElement("p");
  fecha.id = "fecha";

  // Inserto los elementos base dentro de la tarjeta.
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(hora);
  tarjeta.appendChild(fecha);

  // Añado el párrafo de la frase solo cuando se muestra la vista completa.
  let frase;
  if (vistaCompleta) {
    frase = document.createElement("p");
    frase.className = "frase-reloj";
    tarjeta.appendChild(frase);
  }

  function actualizarHora() {
    // Leo la hora del dispositivo cada vez que se actualiza el reloj.
    const ahora = new Date();
    hora.textContent = ahora.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false //Fuerza el formato de 24 horas en lugar de AM/PM.
    });

    // Uso la misma fecha del reloj para que el día cambie a medianoche.
    fecha.textContent = ahora.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });

    // Actualizo la frase según la hora actual si existe el elemento.
    if (frase) frase.textContent = obtenerFrase(ahora);
  }

  // Muestro la hora al entrar y después la actualizo cada segundo.
  actualizarHora();
  setInterval(actualizarHora, 1000);
}
