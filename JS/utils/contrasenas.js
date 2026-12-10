import crearTituloTarjeta from "./iconoTarjeta.js";

const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()-_=+";

function elegirCaracter(grupo) {
  // Sorteo una posición del grupo y devuelvo el carácter que hay ahí.
  const indice = Math.floor(Math.random() * grupo.length);
  return grupo[indice];
}

function generarContrasena(longitud) {
  // Empiezo con uno de cada grupo para que siempre salgan los cuatro tipos.
  const caracteres = [
    elegirCaracter(mayusculas),
    elegirCaracter(minusculas),
    elegirCaracter(numeros),
    elegirCaracter(simbolos)
  ];

  // Para los que faltan ya puedo elegir de cualquiera de los cuatro grupos.
  const todos = mayusculas + minusculas + numeros + simbolos;
  while (caracteres.length < longitud) {
    caracteres.push(elegirCaracter(todos));
  }

  // Mezclo las posiciones para que la mayúscula y el símbolo puedan salir en cualquier sitio.
  for (let i = caracteres.length - 1; i > 0; i--) {
    const otraPosicion = Math.floor(Math.random() * (i + 1));
    const guardado = caracteres[i];
    caracteres[i] = caracteres[otraPosicion];
    caracteres[otraPosicion] = guardado;
  }

  // Uno los caracteres sin espacios ni comas.
  return caracteres.join("");
}

export default function iniciarContrasenas() {
  const tarjeta = document.querySelector("#contrasenas");
  if (!tarjeta) return;

  // En su página es el título principal; en la portada es el título de una tarjeta.
  const vistaCompleta = document.body.dataset.pagina === "contrasenas";
  const titulo = crearTituloTarjeta("Generador de contraseña segura", "contrasenas", vistaCompleta);
  tarjeta.appendChild(titulo);

  const formulario = document.createElement("form");
  const etiqueta = document.createElement("label");
  etiqueta.htmlFor = "longitud";
  etiqueta.textContent = "Longitud de la contraseña (12–50)";

  // El campo empieza en 12 y solo admite números enteros hasta 50.
  const longitud = document.createElement("input");
  longitud.id = "longitud";
  longitud.type = "number";
  longitud.min = "12";
  longitud.max = "50";
  longitud.step = "1";
  longitud.required = true;
  longitud.value = "12";

  // Dejo dos flechas visibles para cambiar la longitud también en el móvil.
  const control = document.createElement("div");
  control.className = "control-longitud";
  control.appendChild(longitud);
  for (const subir of [true, false]) {
    const flecha = document.createElement("button");
    flecha.type = "button";
    flecha.textContent = subir ? "▴" : "▾";
    flecha.setAttribute("aria-label", subir ? "Aumentar longitud" : "Reducir longitud");
    flecha.addEventListener("click", () => {
      if (subir) longitud.stepUp();
      else longitud.stepDown();
    });
    control.appendChild(flecha);
  }

  const boton = document.createElement("button");
  boton.type = "submit";
  boton.textContent = "Generar contraseña";
  // Preparo el resultado una vez y lo muestro al generar la primera contraseña.
  const bloqueResultado = document.createElement("div");
  bloqueResultado.className = "bloque-resultado";
  bloqueResultado.hidden = true;

  const etiquetaResultado = document.createElement("label");
  etiquetaResultado.htmlFor = "resultado-contrasena";
  etiquetaResultado.textContent = "Contraseña generada:";
  
  const resultado = document.createElement("output");
  resultado.id = "resultado-contrasena";
  bloqueResultado.appendChild(etiquetaResultado);
  bloqueResultado.appendChild(resultado);

  formulario.appendChild(etiqueta);
  formulario.appendChild(control);
  formulario.appendChild(boton);
  formulario.appendChild(bloqueResultado);
  tarjeta.appendChild(formulario);

  // El navegador comprueba la longitud antes de enviar el formulario con el botón o con Enter.
  formulario.addEventListener("submit", (event) => {
    event.preventDefault();
    resultado.value = generarContrasena(longitud.valueAsNumber);
    bloqueResultado.hidden = false;
  });
}
