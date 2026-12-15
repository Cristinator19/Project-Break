import crearTituloTarjeta from "./iconoTarjeta.js";

// Uso la misma clave en la portada y en la página de enlaces para compartir la lista.
const claveEnlaces = "listaEnlaces";

function esDireccionValida(texto) {
  // .test(texto) pregunta si el texto cumple el patrón y devuelve true o false.
  // ^https:\/\/ exige https:// al principio. 
  // [^/\\?#\s] pide un primer carácter para el dominio, no vale \ ni / ni ? ni # ni espacio.
  // [\s\\] busca espacios en blanco o barras invertidas en cualquier posición.
  if (!/^https:\/\/[^/\\?#\s]/i.test(texto) || /[\s\\]/.test(texto)) return false;
  try {
    const url = new URL(texto);
    // "www.biblioteca.es" se divide en ["www", "biblioteca", "es"].
    const partes = url.hostname.split(".");
    // pop() saca "es" y deja ["www", "biblioteca"] en partes.
    const extension = partes.pop();
    // ^[a-z0-9] pide una letra o un número al principio.
    // [a-z0-9-]{0,61} permite hasta 61 letras, números o guiones en medio.
    // El último [a-z0-9] pide que la parte termine con una letra o un número.
    // (?:...)? hace opcional lo que sigue al primer carácter: "a" también vale.
    // $ marca el final e i admite mayúsculas. El máximo es 1 + 61 + 1 = 63.
    const parteValida = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
    return (
      // Rechazo las direcciones que llevan credenciales antes de la @.
      !url.username && !url.password &&
      // Cuento el dominio con sus puntos. La ruta que va después no entra en los 253.
      url.hostname.length <= 253 &&
      // Tras sacar la extensión debe quedar alguna parte. "www" también cuenta.
      partes.length > 0 &&
      // every comprueba todas las partes: cada una debe cumplir el patrón parteValida.
      partes.every(parte => parteValida.test(parte)) &&
      // Pido entre 2 y 63 letras. Pasan "es", "fr", "jp" y también "info".
      /^[a-z]{2,63}$/i.test(extension)
    );
  } catch {
    return false;
  }
}

// Para comparar nombres ignoro mayúsculas y espacios de más.
function normalizarNombre(nombre) {
  return nombre.trim().replace(/\s+/g, " ").toLowerCase();
}

function leerEnlaces() {
  const texto = localStorage.getItem(claveEnlaces);
  // La primera vez empiezo con una lista vacía.
  if (texto === null) {
    return [];
  }
  // Si ya guardé enlaces los devuelvo
  return JSON.parse(texto);
}

export default function iniciarEnlaces() {

  const tarjeta = document.querySelector("#enlaces");
  if (!tarjeta) return;

  const vistaCompleta = document.body.dataset.pagina === "enlaces";
  tarjeta.appendChild(crearTituloTarjeta("Enlaces de interés", "enlaces", vistaCompleta));

  const formulario = document.createElement("form");
  // Compruebo los campos al enviar para mostrar el error debajo del botón.
  formulario.noValidate = true;

  // Reutilizo esta función para crear los dos campos y sus etiquetas.
  function crearCampo(nombre, id, tipo, placeHolder) {

    const etiqueta = document.createElement("label");
    // Uso el mismo id en la etiqueta y el campo: al pulsar el texto puedo empezar a escribir.
    etiqueta.htmlFor = id;
    etiqueta.textContent = nombre;

    const campo = document.createElement("input");
    campo.id = id;
    campo.type = tipo;
    campo.placeholder = placeHolder;
    campo.required = true;    

    formulario.appendChild(etiqueta);
    formulario.appendChild(campo);
    
    return campo;
  }

  const titulo = crearCampo("Nombre del enlace", "nombreEnlace", "text", "Introduce el nombre del enlace");
  const direccion = crearCampo("Dirección web", "urlEnlace", "url", "https://ejemplo.es");

  const boton = document.createElement("button");
  boton.type = "submit";
  boton.textContent = "Añadir enlace";
  formulario.appendChild(boton);
  tarjeta.appendChild(formulario);

  const errorFormulario = document.createElement("p");
  errorFormulario.className = "errorEnlaces";
  errorFormulario.setAttribute("role", "alert");
  tarjeta.appendChild(errorFormulario);

  // Al escribir de nuevo, borro solo el aviso del formulario.
  formulario.addEventListener("input", () => {
    errorFormulario.textContent = "";
  });

  const mensaje = document.createElement("p");
  mensaje.className = "errorEnlaces";
  mensaje.setAttribute("role", "status");
  tarjeta.appendChild(mensaje);
  const lista = document.createElement("ul");
  lista.className = "listaEnlaces";
  lista.setAttribute("aria-label", "Enlaces guardados");
  tarjeta.appendChild(lista);

  const eliminarTodos = document.createElement("button");
  eliminarTodos.type = "button";
  eliminarTodos.className = "eliminarTodos";
  eliminarTodos.textContent = "Eliminar todos los enlaces";
  eliminarTodos.hidden = true;
  tarjeta.appendChild(eliminarTodos);

  eliminarTodos.addEventListener("click", () => {
    if (actualizarEnlaces("eliminarTodos")) titulo.focus();
  });

  function mostrarEnlaces() {
    try {
      const enlaces = leerEnlaces();
      // Vacío solo la lista de la pantalla para no repetir las filas al dibujarlas otra vez.
      lista.replaceChildren();
      for (const enlace of enlaces) {
        if (!esDireccionValida(enlace.url)) continue;
        const fila = document.createElement("li");
        const enlaceWeb = document.createElement("a");
        enlaceWeb.href = enlace.url;
        enlaceWeb.textContent = enlace.nombre;
        enlaceWeb.target = "_blank";
        enlaceWeb.rel = "noopener noreferrer";

        // La X es un botón aparte para que al borrar no se abra la página.
        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.textContent = "×";
        eliminar.setAttribute("aria-label", `Eliminar ${enlace.nombre}`);
        eliminar.addEventListener("click", () => {
          // Para borrar solo necesito el id del enlace donde pulso la X.
          actualizarEnlaces("eliminar", enlace.id);
        });
        fila.appendChild(enlaceWeb);
        fila.appendChild(eliminar);
        lista.appendChild(fila);
      }
      //Si no hay enlaces, oculto el botón de eliminar todos y borro el mensaje de error.
      eliminarTodos.hidden = lista.childElementCount === 0;
      mensaje.textContent = "";
    } catch {
      mensaje.textContent = "No se pudieron leer los enlaces guardados.";
    }
  }

  function actualizarEnlaces(accion, dato) {
    try {
      let enlaces = leerEnlaces();

      if (accion === "eliminarTodos") {
        enlaces = [];
      } else if (accion === "eliminar") {
        const idEliminar = dato;
        // Me quedo con todos los enlaces que tienen un id distinto al que quiero borrar.
        enlaces = enlaces.filter(enlace => enlace.id !== idEliminar);
      } else if (accion === "añadir") {
        const nombreNuevo = normalizarNombre(dato.nombre);
        const nombreRepetido = enlaces.some(enlace => normalizarNombre(enlace.nombre) === nombreNuevo);
        if (nombreRepetido) {
          errorFormulario.textContent = "Ya existe un enlace con ese nombre.";
          titulo.focus();
          return false;
        }

        // URL unifica el dominio y la barra de la raíz, pero respeta la ruta.
        const urlNueva = new URL(dato.url).href;
        const urlRepetida = enlaces.some(enlace =>
          esDireccionValida(enlace.url) && new URL(enlace.url).href === urlNueva
        );
        if (urlRepetida) {
          errorFormulario.textContent = "Esta dirección web ya está guardada.";
          direccion.focus();
          return false;
        }

        enlaces.push(dato);
      }

      // localStorage guarda texto, así que convierto la lista con JSON.stringify.
      localStorage.setItem(claveEnlaces, JSON.stringify(enlaces));
      mostrarEnlaces();
      return true;
    } catch {
      mensaje.textContent = "No se pudo guardar el cambio en este navegador.";
      return false;
    }
  }

  formulario.addEventListener("submit", event => {
    // Evito que se recargue la página y quito los espacios de los extremos de cada campo.
    event.preventDefault();
    const nombre = titulo.value.trim();
    const url = direccion.value.trim();
    if (!nombre) {
      errorFormulario.textContent = "Escribe un nombre para el enlace.";
      titulo.focus();
      return;
    }
    if (!direccion.validity.valid || !esDireccionValida(url)) {
      errorFormulario.textContent = "Escribe una dirección completa que empiece por https:// y no contenga espacios ni barras invertidas.";
      direccion.focus();
      return;
    }
    errorFormulario.textContent = "";
    // El identificador permite eliminar cada enlace por separado.
    const nuevo = { id: crypto.randomUUID(), nombre, url };
    // Solo limpio los campos si se ha guardado el enlace.
    if (actualizarEnlaces("añadir", nuevo)) {
      formulario.reset();
      titulo.focus();
    }
  });

  // Si cambio la lista en otra pestaña, actualizo también esta vista.
  window.addEventListener("storage", event => {
    if (event.key === claveEnlaces || event.key === null) mostrarEnlaces();
  });
  mostrarEnlaces();

}
