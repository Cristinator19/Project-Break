import cambiarFondo from "./utils/fondos.js";
import iniciarReloj from "./utils/reloj.js";
import iniciarMenu from "./utils/menu.js";

iniciarMenu();

// Elegimos el primer fondo al abrir la página.
cambiarFondo();

// El intervalo se expresa en milisegundos.
const intervaloFondo = 20000;
setInterval(cambiarFondo, intervaloFondo);

iniciarReloj();
