/* estado.js — Función fábrica para la región de estado de la carga.
   Práctica 4 · Paso 3. Completa los TODO con la guía abierta. */

// TODO 3.1 crearEstado: recibe los cuatro elementos y DEVUELVE un objeto
//   con tres métodos: cargando(texto), listo() y error(texto).
export function crearEstado({ contenedor, mensaje, reintentar, controles }) {

  // Función auxiliar privada
  function habilitar(activo) {
    controles.forEach((control) => {
      control.disabled = !activo;
    });
  }

  return {
    // Estado de carga
    cargando(texto = "Cargando servicios...") {
      contenedor.classList.remove("con-error");
      mensaje.textContent = texto;
      reintentar.hidden = true;
      habilitar(false);
    },

    // Carga completada
    listo() {
      mensaje.textContent = "";
      habilitar(true);
    },

    // Error durante la carga
    error(texto) {
      contenedor.classList.add("con-error");
      mensaje.textContent = texto;
      reintentar.hidden = false;
      habilitar(true);
    }
  };
}

// TODO 3.2 mensajeDeError(error): devuelve el texto para el usuario según
//   el tipo de error (TypeError, SyntaxError u otro). Es el if...else if
//   del catch de tu Práctica 3, pero con return.
export function mensajeDeError(error) {

  if (error instanceof TypeError) {
    return "No se pudo conectar para leer los servicios. " +
      "Revisa que la página se abra con un servidor (http://), no con doble clic.";

  } else if (error instanceof SyntaxError) {
    return "El archivo de servicios no tiene un formato JSON válido.";

  } else {
    return `No se pudieron leer los servicios: ${error.message}.`;
  }

}