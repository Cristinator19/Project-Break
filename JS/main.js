import cambiarFondo from "./utils/fondos.js";
import iniciarReloj from "./utils/reloj.js";
import iniciarMenu from "./utils/menu.js";
import iniciarWeather from "./utils/weather.js";

iniciarMenu();

// Estas dos tarjetas de la portada por ahora solo llevan título.
document.querySelectorAll(".tarjeta[data-titulo]").forEach(tarjeta => {
  const titulo = document.createElement("h2");
  titulo.textContent = tarjeta.dataset.titulo;
  tarjeta.appendChild(titulo);
});

// Elegimos el primer fondo al abrir la página.
cambiarFondo();

// El intervalo se expresa en milisegundos.
const intervaloFondo = 20000;
setInterval(cambiarFondo, intervaloFondo);

iniciarReloj();
iniciarWeather();
