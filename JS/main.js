import cambiarFondo from "./utils/fondos.js";
import iniciarReloj from "./utils/reloj.js";
import iniciarMenu from "./utils/menu.js";
import iniciarWeather from "./utils/weather.js";
import iniciarContrasenas from "./utils/contrasenas.js";
import iniciarEnlaces from "./utils/enlaces.js";

iniciarMenu();

const pie = document.createElement("footer");
pie.textContent = `Diseñado y desarrollado por Cristina · © ${new Date().getFullYear()}`;
document.body.appendChild(pie);

// Elegimos el primer fondo al abrir la página.
cambiarFondo();

// El intervalo se expresa en milisegundos.
const intervaloFondo = 20000;
setInterval(cambiarFondo, intervaloFondo);

iniciarReloj();
iniciarWeather();
iniciarContrasenas();
iniciarEnlaces();
