export default function iniciarMenu() {
  const cabecera = document.querySelector("header");
  cabecera.innerHTML = `
<nav aria-label="Navegación principal" class="menu">
  <a href="./index.html" title="Inicio">
    <img src="./img/iconos/inicio.svg" alt="Inicio" width="24" height="24">
  </a>
  <a href="./reloj.html" title="Reloj">
    <img src="./img/iconos/reloj.svg" alt="Reloj" width="24" height="24">
  </a>
  <a href="./weather.html" title="Weather">
    <img src="./img/iconos/weather.svg" alt="Weather" width="24" height="24">
  </a>
  <a href="./contrasenas.html" title="Contraseñas">
    <img src="./img/iconos/contrasenas.svg" alt="Contraseñas" width="24" height="24">
  </a>
  <a href="./enlaces.html" title="Enlaces">
    <img src="./img/iconos/enlaces.svg" alt="Enlaces" width="24" height="24">
  </a>
</nav>
  `;

  // Cada página indica en su body qué icono hay que resaltar.
  const enlaceActual = cabecera.querySelector(`a[href="./${document.body.dataset.pagina}.html"]`);
  enlaceActual.setAttribute("aria-current", "page");

  // El menú empieza a 16 px del borde y se queda fijo a 8 px.
  function actualizarFondoMenu() {
    cabecera.classList.toggle("menuFijo", window.scrollY >= 8);
  }

  actualizarFondoMenu();
  window.addEventListener("scroll", actualizarFondoMenu);
}
