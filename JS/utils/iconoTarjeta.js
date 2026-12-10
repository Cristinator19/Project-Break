
export default function crearTituloTarjeta(nombre, archivo, vistaCompleta = false) {
  const titulo = document.createElement(vistaCompleta ? "h1" : "h2");
  titulo.className = "titulo-tarjeta";
  const icono = document.createElement("img");
  icono.className = "icono-tarjeta";
  icono.src = `./img/iconos/${archivo}.svg`;
  // El texto de al lado ya dice cómo se llama la tarjeta.
  icono.alt = "";
  icono.width = 24;
  icono.height = 24;
  titulo.appendChild(icono);
  titulo.append(nombre);
  return titulo;
}
