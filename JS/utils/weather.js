import crearIconoTarjeta from "./iconoTarjeta.js";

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
  const titulo = document.createElement(vistaCompleta ? "h1" : "h2");
  titulo.appendChild(crearIconoTarjeta("Weather", "weather"));

  const lugar = document.createElement("p");
  lugar.className = "lugar";
  lugar.setAttribute("role", "status");
  lugar.textContent = "Consultando el tiempo…";

  // Dejo los datos ocultos hasta que responda WeatherAPI.
  const tiempoActual = document.createElement("div");
  tiempoActual.className = "tiempo-actual";
  tiempoActual.hidden = true;

  // Creo los elementos donde se pintarán el estado, el icono y la temperatura.
  const estado = document.createElement("p");
  estado.className = "estado";
  const icono = document.createElement("img");
  icono.className = "icono-actual";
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
  detalles.className = "detalles-weather";
  tiempoActual.appendChild(detalles);

  const prevision = document.createElement("ul");
  prevision.className = "prevision-horas";
  prevision.tabIndex = 0;
  prevision.setAttribute("aria-label", "Previsión de hoy por horas");
  tiempoActual.appendChild(prevision);

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(lugar);
  tarjeta.appendChild(tiempoActual);
}

function mostrarHoras(lista, horas) {
  // Quito las horas anteriores si la ubicación cambia de Sevilla a la ciudad.
  lista.replaceChildren();
  for (const hora of horas) {
    const columna = document.createElement("li");
    const horario = document.createElement("time");
    //WeatherAPI devuelve cada hora de la previsión con este formato de texto: "2026-12-09 15:00" (fecha + espacio + hora).
    horario.textContent = hora.time.split(" ")[1];
    horario.dateTime = horario.textContent;

    const icono = document.createElement("img");
    icono.src = new URL(hora.condition.icon, "https://cdn.weatherapi.com").href;
    icono.alt = hora.condition.text;
    icono.width = 44;
    icono.height = 44;

    const grados = document.createElement("strong");
    grados.textContent = `${hora.temp_c} °C`;
    const lluvia = document.createElement("small");
    lluvia.textContent = `${hora.precip_mm} mm`;
    lluvia.title = "Precipitación prevista";

    columna.appendChild(horario);
    columna.appendChild(icono);
    columna.appendChild(grados);
    columna.appendChild(lluvia);
    lista.appendChild(columna);
  }
}

// Rellena los elementos visuales de la tarjeta del tiempo y la hace visible.
function mostrarTiempo(tarjeta, datos) {
  
  tarjeta.querySelector(".lugar").textContent = `${datos.location.name} · ${datos.location.country}`;
  tarjeta.querySelector(".estado").textContent = datos.current.condition.text;
  tarjeta.querySelector(".temperatura").textContent = `${datos.current.temp_c} °C`;
  
  const icono = tarjeta.querySelector(".icono-actual");
  
  icono.src = new URL(datos.current.condition.icon, "https://cdn.weatherapi.com").href;
  
  const actual = datos.current;
  tarjeta.querySelector(".detalles-weather").textContent =
    `Precipitación: ${actual.precip_mm} mm · 
    Humedad: ${actual.humidity} % · 
    Viento: ${actual.wind_kph} km/h`;
  mostrarHoras(tarjeta.querySelector(".prevision-horas"), datos.forecast.forecastday[0].hour);
  tarjeta.querySelector(".tiempo-actual").hidden = false;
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
    } catch {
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
