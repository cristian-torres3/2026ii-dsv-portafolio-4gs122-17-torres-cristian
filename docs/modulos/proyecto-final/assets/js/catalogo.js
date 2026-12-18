/* catalogo.js · Integrante B · catalogo.html
   Construye la tabla «Colección General» desde data/catalogo.json.
   Completa los TODO en orden, con la guía abierta (E02). */

// B1 Referencias a los elementos del HTML
const cuerpoCatalogo = document.querySelector("#cuerpo-catalogo");
const estadoCatalogo = document.querySelector("#estado-catalogo");
const fechaCatalogo = document.querySelector("#fecha-catalogo");

// B2 Función auxiliar: crea una celda <td> con su texto
// y, si se indica, su atributo headers.
function crearCeldaLibro(texto, headers) {
  const td = document.createElement("td");
  td.textContent = texto;

  if (headers) {
    td.setAttribute("headers", headers);
  }

  return td;
}

// B3 crearFilaLibro(libro, numero): crea una fila de la tabla.
function crearFilaLibro(libro, numero) {
  const id = `lib-${numero}`;
  const fila = document.createElement("tr");

  // Encabezado de fila con el título del libro
  const th = document.createElement("th");
  th.scope = "row";
  th.id = id;

  const cite = document.createElement("cite");
  cite.textContent = libro.titulo;
  th.append(cite);

  // Celda de ejemplares disponibles
  const disponibles = crearCeldaLibro(
    libro.disponibles,
    `${id} ej-dom ej-dom-disp`
  );

  // Identificar los libros agotados
  if (libro.disponibles === 0) {
    disponibles.classList.add("agotado");
  }

  // Agregar las celdas a la fila
  fila.append(
    th,
    crearCeldaLibro(libro.autor),
    crearCeldaLibro(libro.anio),
    crearCeldaLibro(libro.enSala, `${id} ej-sala`),
    crearCeldaLibro(libro.ejemplares, `${id} ej-dom ej-dom-total`),
    disponibles
  );

  return fila;
}

// B4 cargarCatalogo(): carga los datos JSON y construye la tabla.
async function cargarCatalogo() {

  // Mostrar el estado de carga
  estadoCatalogo.classList.remove("con-error");
  estadoCatalogo.textContent = "Cargando el catálogo…";

  try {
    // Solicitar los datos del catálogo
    const respuesta = await fetch("data/catalogo.json");

    // Comprobar que la respuesta sea correcta
    if (!respuesta.ok) {
      throw new Error(`el servidor respondió ${respuesta.status}`);
    }

    // Convertir la respuesta a JSON
    const datos = await respuesta.json();

    // RC2: Mostrar la fecha de actualización del catálogo
    const fechaActualizacion = datos.actualizado;

    // Crear el elemento HTML <time>
    const elementoFecha = document.createElement("time");
    elementoFecha.dateTime = fechaActualizacion;

    // Separar año, mes y día
    const partesFecha = fechaActualizacion.split("-");

    // Construir la fecha
    const fecha = new Date(
      Number(partesFecha[0]),
      Number(partesFecha[1]) - 1,
      Number(partesFecha[2])
    );

    // Formatear la fecha en español
    const formatoFecha = new Intl.DateTimeFormat("es", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    elementoFecha.textContent = formatoFecha.format(fecha);

    // Mostrar la fecha debajo del título Colección General
    fechaCatalogo.replaceChildren(
      "Catálogo actualizado al ",
      elementoFecha
    );

    // Construir las filas de la tabla
    const filas = datos.libros.map(
      (libro, i) => crearFilaLibro(libro, i + 1)
    );

    // Insertar las filas en la tabla
    cuerpoCatalogo.replaceChildren(...filas);

    // Limpiar el mensaje de carga
    estadoCatalogo.textContent = "";

  } catch (error) {

    // Registrar el error en la consola
    console.error("Catálogo:", error);

    // Mostrar el mensaje de error
    estadoCatalogo.classList.add("con-error");
    estadoCatalogo.textContent = "No se pudo cargar el catálogo. ";

    // Crear el botón Reintentar
    const reintentar = document.createElement("button");
    reintentar.type = "button";
    reintentar.textContent = "Reintentar";

    // Volver a cargar el catálogo al pulsar el botón
    reintentar.addEventListener("click", cargarCatalogo);

    estadoCatalogo.append(reintentar);
  }
}

// B5 Iniciar la carga del catálogo
cargarCatalogo();