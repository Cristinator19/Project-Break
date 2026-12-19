import crearTituloTarjeta from "./iconoTarjeta.js";

/* ---------------- WIDGET DEL TIEMPO ---------------- */

// Compruebo el estado del permiso de geolocalización del navegador (granted, prompt o denied)
async function comprobarPermisoUbicacion() {
  try {
    const permiso = await navigator.permissions.query({ name: "geolocation" });
    return permiso.state;
  } catch {
    return "prompt";
  }
}

// Solicito las coordenadas GPS actuales
function obtenerUbicacionGPS() {
 return new Promise((resolve, reject) => {

    //Comprobar si el navegador soporta la geolocalización
    if (!navigator.geolocation) {
        reject(new Error("La geolocalización no es compatible con este navegador."));
        return;
    }
    //Configuración de la geolocalización
    const opciones = {
            enableHighAccuracy: false, // No necesitamos una precisión alta
            timeout: 10000, // Tiempo máximo de espera para obtener la ubicación  
            maximumAge: 300000  //Permite reutilizar una ubicación de hasta 5 minutos
    };

    //Obtener la ubicación del usuario
    navigator.geolocation.getCurrentPosition(
        (position) => { 
            resolve(position);
        },
        (error) => {
            reject(error);
        },
        opciones
    );
  });
}

// Consulta la API de WeatherAPI para obtener los datos meteorológicos de la ubicación indicada.
async function obtenerTiempo(ubicacion) {
  const apiKey = "7d1c7330aa094a369b0180440260212";

  // Con forecast recibo el tiempo actual y las horas de hoy en la misma petición.
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(ubicacion)}&days=1&lang=es&aqi=no`;
  
  const respuesta = await fetch(url);

  if (!respuesta.ok) throw new Error("No se pudo consultar el tiempo.");

  const datos = await respuesta.json();
  return datos;
}

// Genero la estructura HTML inicial de la tarjeta del tiempo y la deja oculta hasta tener datos.
function crearTarjetaTiempo(tarjeta) {
  // Creo el encabezado y el texto de estado inicial para accesibilidad.
  const vistaCompleta = document.body.dataset.pagina === "weather";
  const titulo = crearTituloTarjeta("El tiempo", "weather", vistaCompleta);

  const lugar = document.createElement("p");
  lugar.className = "lugar";
  lugar.setAttribute("role", "status");
  lugar.textContent = "Consultando el tiempo…";

  // Dejo los datos ocultos hasta que responda WeatherAPI.
  const tiempoActual = document.createElement("div");
  tiempoActual.className = "tiempoActual";
  tiempoActual.hidden = true;

  // Creo los elementos donde se pintarán el estado, el icono y la temperatura.
  const estado = document.createElement("p");
  estado.className = "estado";
  const icono = document.createElement("img");
  icono.className = "iconoActual";
  icono.alt = "";
  icono.width = 64;
  icono.height = 64;
  const temperatura = document.createElement("strong");
  temperatura.className = "temperatura";

  // Pongo el termómetro al lado del número que devuelve WeatherAPI.
  const termometro = document.createElement("img");
  termometro.src = "./img/iconos/temperatura.svg";
  termometro.alt = "";
  termometro.width = 36;
  termometro.height = 36;

  // Ensamblo los bloques y los añado a la tarjeta principal.
  tiempoActual.appendChild(estado);
  tiempoActual.appendChild(icono);
  tiempoActual.appendChild(termometro);
  tiempoActual.appendChild(temperatura);

  const detalles = document.createElement("p");
  detalles.className = "detallesWeather";
  tiempoActual.appendChild(detalles);

  if (vistaCompleta) {
    const sol = document.createElement("div");
    sol.className = "horasSol";
    tiempoActual.appendChild(sol);
  }

  const prevision = document.createElement("div");
  prevision.className = "previsionHoras";
  prevision.tabIndex = 0;
  prevision.setAttribute("aria-label", "Previsión de hoy por horas");
  tiempoActual.appendChild(prevision);

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(lugar);
  tarjeta.appendChild(tiempoActual);
}

function crearIcono(archivo) {
  const icono = document.createElement("img");
  icono.src = `./img/iconos/${archivo}.svg`;
  icono.alt = "";
  icono.width = 22;
  icono.height = 22;
  return icono;
}

// WeatherAPI devuelve el amanecer y el atardecer en formato de 12 horas.
function horaSolar(texto) {
  const partes = texto?.match(/^(\d+):(\d+) (AM|PM)$/i);
  if (!partes) return "—";
  const hora = Number(partes[1]) % 12 + (partes[3].toUpperCase() === "PM" ? 12 : 0);
  return String(hora).padStart(2, "0") + ":" + partes[2];
}

function mostrarSol(contenedor, astro) {
  contenedor.replaceChildren();
  for (const [nombre, hora] of [["Amanecer", astro?.sunrise], ["Atardecer", astro?.sunset]]) {
    const dato = document.createElement("span");
    dato.append(crearIcono(nombre.toLowerCase()), `${nombre} ${horaSolar(hora)}`);
    contenedor.appendChild(dato);
  }
}

let temporizadorHora;

function marcarHoraActual(tabla, horas, renovarDia) {
  clearTimeout(temporizadorHora);
  const ahora = Date.now();
  // WeatherAPI indica el inicio de cada hora en segundos, independientemente de la zona horaria del navegador.
  const indice = horas.findIndex(hora => {
    const inicio = hora.time_epoch * 1000;
    return inicio <= ahora && ahora < inicio + 3600000;
  });

  for (const celda of tabla.querySelectorAll(".horaActual")) {
    celda.classList.remove("horaActual");
    celda.removeAttribute("aria-current");
  }
  if (indice === -1) return;

  for (const fila of tabla.rows) {
    fila.cells[indice].classList.add("horaActual");
  }
  const actual = tabla.rows[0].cells[indice];
  actual.setAttribute("aria-current", "time");

  // Espero hasta el próximo cambio de hora sin comprobar el reloj cada segundo.
  const siguiente = (horas[indice].time_epoch + 3600) * 1000;
  temporizadorHora = setTimeout(() => {
    const finDelDia = (horas[horas.length - 1].time_epoch + 3600) * 1000;
    if (Date.now() >= finDelDia) {
      renovarDia();
    } else {
      marcarHoraActual(tabla, horas, renovarDia);
    }
  }, siguiente - ahora);
  return actual;
}

function desplazarAlEntrar(contenedor, actual) {
  // Si la ubicación sustituye a Sevilla, conservo el desplazamiento del usuario.
  if (!actual || contenedor.dataset.desplazado) return;
  contenedor.dataset.desplazado = "true";

  // Dejo una hora anterior visible siempre que quepan las dos columnas.
  const anterior = actual.previousElementSibling;
  const caben = anterior && anterior.offsetWidth + actual.offsetWidth <= contenedor.clientWidth;
  contenedor.scrollTo({
    left: caben ? anterior.offsetLeft : actual.offsetLeft,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}

function mostrarHoras(contenedor, horas, vistaCompleta, renovarDia) {
  // Cada fila indica el icono, el título, el campo de WeatherAPI y su unidad.
  const filas = [
    [null, "Hora", "time"],
    [null, "Estado", "condition"],
    ["temperatura", "Temperatura", "temp_c", " °C"]
  ];
  if (vistaCompleta) filas.push(["sensacion", "Sensación térmica", "feelslike_c", " °C"]);
  filas.push(["lluvia", "Precipitación", "precip_mm", " mm"]);
  if (vistaCompleta) {
    filas.push(
      ["probabilidad", "Prob. de lluvia", "chance_of_rain", " %"],
      ["humedad", "Humedad", "humidity", " %"],
      ["viento", "Viento", "wind_kph", " km/h"],
      ["uv", "Índice UV", "uv", ""]
    );
  }

  const tabla = document.createElement("table");
  tabla.setAttribute("aria-label", "Previsión de hoy por horas");
  for (const [archivo, nombre, campo, unidad] of filas) {
    const fila = tabla.insertRow();
    fila.dataset.campo = campo;

    for (const hora of horas) {
      const celda = document.createElement(campo === "time" ? "th" : "td");
      const horario = hora.time.split(" ")[1];
      if (campo === "time") {
        celda.scope = "col";
        celda.textContent = horario;
      } else if (campo === "condition") {
        const icono = document.createElement("img");
        icono.src = new URL(hora.condition.icon, "https://cdn.weatherapi.com").href;
        icono.alt = hora.condition.text;
        icono.title = hora.condition.text;
        icono.width = 44;
        icono.height = 44;
        celda.appendChild(icono);
      } else {
        const icono = crearIcono(archivo);
        icono.alt = nombre;
        icono.width = 16;
        icono.height = 16;
        celda.title = nombre;
        const valor = hora[campo] == null ? "—" : hora[campo] + unidad;
        celda.append(icono, valor);
      }
      fila.appendChild(celda);
    }
  }

  // Abro la previsión a partir de la hora local de la ciudad.
  contenedor.replaceChildren(tabla);
  const actual = marcarHoraActual(tabla, horas, renovarDia);
  desplazarAlEntrar(contenedor, actual);
}

// Rellena los elementos visuales de la tarjeta del tiempo y la hace visible.
function mostrarTiempo(tarjeta, datos) {
  
  tarjeta.querySelector(".lugar").textContent = `${datos.location.name} · ${datos.location.country}`;
  tarjeta.querySelector(".estado").textContent = datos.current.condition.text;
  tarjeta.querySelector(".temperatura").textContent = `${datos.current.temp_c} °C`;
  
  const icono = tarjeta.querySelector(".iconoActual");
  
  icono.src = new URL(datos.current.condition.icon, "https://cdn.weatherapi.com").href;
  
  const actual = datos.current;
  const detalles = tarjeta.querySelector(".detallesWeather");
  const datosActuales = [
    `Precipitación: ${actual.precip_mm} mm ·`,
    `Humedad: ${actual.humidity} % ·`,
    `Viento: ${actual.wind_kph} km/h`
  ];

  detalles.replaceChildren();
  for (const texto of datosActuales) {
    const dato = document.createElement("span");
    dato.textContent = texto;
    if (detalles.firstChild) detalles.append(" ");
    detalles.appendChild(dato);
  }

  const hoy = datos.forecast.forecastday[0];
  const sol = tarjeta.querySelector(".horasSol");
  if (sol) mostrarSol(sol, hoy.astro);
  tarjeta.querySelector(".tiempoActual").hidden = false;
  const contenedor = tarjeta.querySelector(".previsionHoras");
  // Solo al terminar el día necesito pedir las horas del día siguiente.
  async function renovarDia() {
    const tabla = contenedor.querySelector("table");
    const { lat, lon } = datos.location;
    try {
      const nuevosDatos = await obtenerTiempo(`${lat},${lon}`);
      if (tabla.isConnected) mostrarTiempo(tarjeta, nuevosDatos);
    } catch {
      if (!tabla.isConnected) return;
      contenedor.textContent = "No se pudo actualizar la previsión. Recarga la página para volver a intentarlo.";
    }
  }
  mostrarHoras(contenedor, hoy.hour, Boolean(sol), renovarDia);
}

// Coordina la obtención de ubicación, la petición del tiempo y el pintado o manejo de errores.
export default async function iniciarWeather() {

  const tarjeta = document.querySelector("#weather");

  if (!tarjeta) return;

  crearTarjetaTiempo(tarjeta);

  const permiso = await comprobarPermisoUbicacion();

  // Si todavía no tengo permiso, muestro primero el tiempo de Sevilla.
  if (permiso !== "granted") {
    try {
      const datosIniciales = await obtenerTiempo("Sevilla");
      mostrarTiempo(tarjeta, datosIniciales);
    } catch (error) {
      console.log(error);
      tarjeta.querySelector(".lugar").textContent = "No se pudo cargar el tiempo.";
    }
  }

  if (permiso === "denied") return;

  try {
    const posicion = await obtenerUbicacionGPS();
    const { latitude, longitude } = posicion.coords;
    const datos = await obtenerTiempo(`${latitude},${longitude}`);
    mostrarTiempo(tarjeta, datos);
  } catch {
    // Si ya tenía permiso, todavía no he consultado Sevilla.
    if (permiso === "granted") {
      try {
        const datos = await obtenerTiempo("Sevilla");
        mostrarTiempo(tarjeta, datos);
      } catch {
        tarjeta.querySelector(".lugar").textContent = "No se pudo cargar el tiempo.";
      }
    }
  }
}
