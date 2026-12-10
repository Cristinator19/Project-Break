import cambiarFondo from "./utils/fondos.js";
import iniciarReloj from "./utils/reloj.js";
import iniciarMenu from "./utils/menu.js";
import iniciarWeather from "./utils/weather.js";
import iniciarContrasenas from "./utils/contrasenas.js";
import crearTituloTarjeta from "./utils/iconoTarjeta.js";

iniciarMenu();
const enlaces = document.querySelector("#enlaces");
if (enlaces) enlaces.appendChild(crearTituloTarjeta(enlaces.dataset.titulo, "enlaces"));


// Elegimos el primer fondo al abrir la página.
cambiarFondo();

// El intervalo se expresa en milisegundos.
const intervaloFondo = 20000;
setInterval(cambiarFondo, intervaloFondo);

iniciarReloj();
iniciarWeather();
iniciarContrasenas();
