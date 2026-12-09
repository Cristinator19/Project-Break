export default function crearIconoTarjeta(nombre, archivo) {
  const icono = document.createElement("img");
  icono.className = "icono-tarjeta";
  icono.src = `./img/iconos/${archivo}.svg`;
  icono.alt = nombre;
  icono.title = nombre;
  icono.width = 24;
  icono.height = 24;
  return icono;
}
