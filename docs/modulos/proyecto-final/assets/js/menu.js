/* menu.js · Integrante A · Las tres páginas.
   Pide menu.html y pone su lista dentro del <nav id="menu">.
   Completa los TODO en orden, con la guía abierta (E01). */

// TODO A1 a A4 cargarMenu(): sigue el molde de la guía.
async function cargarMenu() {
   const nav = document.querySelector("#menu");
   try {
      // A1 · Pedir el menú por HTTP y comprobar que el servidor respondió con éxito
      const respuesta = await fetch("menu.html");
      if (!respuesta.ok) {
         throw new Error(`menu.html respondió ${respuesta.status}`);
      }

      // A2 · Leer el texto y convertirlo en un documento (sin innerHTML)
      const texto = await respuesta.text();
      const documento = new DOMParser().parseFromString(texto, "text/html");
      const lista = documento.querySelector("ul");
      if (!lista) {
         throw new Error("menu.html no contiene una lista <ul>");
      }

      // A3 · Marcar la página actual
      const actual = location.pathname.split("/").pop() || "index.html";
      for (const enlace of lista.querySelectorAll("a")) {
         if (enlace.getAttribute("href") === actual) {
            enlace.setAttribute("aria-current", "page");
         }
      }

      // A4 · Colocar la lista nueva en lugar del menú de respaldo
      nav.querySelector("ul").replaceWith(lista);
   } catch (error) {
      // Sin mensaje en la página: queda el menú de respaldo
      console.warn("Se usa el menú de respaldo:", error.message);
   }
}

cargarMenu();

