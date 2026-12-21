# Mi dashboard

[**Abrir el dashboard**](https://cristinator19.github.io/Project-Break/)

Soy Cristina y este es mi primer **Project Break**. El reto era crear cuatro herramientas independientes y conseguir que funcionaran juntas en una misma página.

Para darle mi toque, elegí un fondo de galaxias, nebulosas y planetas. Cada 20 segundos cambia la imagen y, como algunas son bastante luminosas, añadí un fondo oscuro semitransparente a las tarjetas y al pie de página para que el texto se siga leyendo bien.

![Portada del dashboard con el reloj, los enlaces, el tiempo en Sevilla y el generador de contraseñas sobre un fondo de la Tierra](./img/capturas/inicio.png)

## ¿Qué encontrarás al abrirlo?

Desde la portada puedes usar las cuatro herramientas. Si quieres ver alguna con más detalle, pulsa su icono en el menú superior.

### 🕒 Reloj

Muestra la hora de tu dispositivo en formato de 24 horas y la fecha. En la página del reloj añadí siete frases que cambian según el momento del día. Esta es la que aparece de madrugada.

> Son horas de vampiro: si sigues despierto, es que el bug ganó.

### 🌤️ El tiempo

En la portada dejé a la vista la temperatura y las precipitaciones por hora. La previsión se abre en la hora actual de la ciudad para que no tengas que desplazarte desde las doce de la noche.

En la vista completa añadí la sensación térmica, la probabilidad de lluvia, la humedad, el viento y el índice UV. También puedes consultar a qué hora amanece y anochece.

Si das permiso al navegador, verás el tiempo de tu ubicación. Si prefieres no compartirla, verás el de Sevilla.

### 🔐 Generador de contraseñas

Puedes elegir entre 12 y 50 caracteres. Para asegurarme de que siempre haya mayúsculas, minúsculas, números y símbolos, primero elijo un carácter de cada grupo, después completo la contraseña y al final mezclo las posiciones. Junto al resultado añadí un botón para copiarlo con un clic.

### 🔗 Enlaces de interés

Puedes guardar tus páginas favoritas con el nombre que quieras y eliminarlas de una en una o todas a la vez. La lista se guarda en el navegador mediante `localStorage` y se comparte entre la portada y la página de enlaces.

Al comprobar si un enlace está repetido, tuve en cuenta un caso muy práctico. Quería poder guardar dos vídeos distintos de YouTube. Por eso comparo la dirección completa, incluido el identificador de cada vídeo. También compruebo el nombre para evitar que aparezcan dos enlaces llamados «Google» y «google».

## Lo que he aprendido

Una de las cosas que más he practicado ha sido cómo reutilizar el código. Por ejemplo, para mostrar dos versiones de la previsión meteorológica, uso la misma respuesta de la API y elijo qué datos enseñar según la página.

He trabajado con **HTML, CSS y JavaScript**. Utilicé Grid y Flexbox para adaptar las tarjetas al tamaño de la pantalla, y `fetch` y `async/await` para consultar el tiempo. También aprendí a escuchar el evento `storage` para que, si añades un enlace en una pestaña, la lista se actualice en la otra.

## Cómo probarlo en local

1. Clona el repositorio y entra en la carpeta del proyecto.

   ```bash
   git clone https://github.com/Cristinator19/Project-Break.git
   cd Project-Break
   ```

2. Abre la carpeta en Visual Studio Code.
3. Con la extensión **Live Server** instalada, haz clic derecho en `index.html` y elige **Open with Live Server**.

Para usar tu propia clave de [WeatherAPI](https://www.weatherapi.com/), cambia el valor de `apiKey` en [weather.js](./JS/utils/weather.js). Ten en cuenta que las claves incluidas en el JavaScript del navegador son públicas.

## Créditos

- Fotografías de fondo de [Unsplash](https://unsplash.com/).
- Datos e iconos de la previsión meteorológica de [WeatherAPI](https://www.weatherapi.com/).

---

Diseñado y desarrollado por [Cristina](https://github.com/Cristinator19).
