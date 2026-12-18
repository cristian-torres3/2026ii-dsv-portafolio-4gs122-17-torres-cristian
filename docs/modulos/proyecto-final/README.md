# 2026ii-dsv-proyecto-4gs122-eq06 — Biblioteca Universitaria: Préstamo a Domicilio

Proyecto semestral de **Desarrollo de Software V (8400)** — Licenciatura en Desarrollo y Gestión de Software, Universidad Tecnológica de Panamá (Centro Regional de Veraguas, FISC), II Semestre 2026, Prof. José Peralta B.

## Equipo 06 (Grupo 4GS122)

* Keneth Hernández — 4GS122-12
* Cristian Torres — 4GS122-17
* Luis Díaz — 4GS122-10

## Enlaces

* **Repositorio:** https://github.com/kenethlhu/2026ii-dsv-proyecto-4gs122-eq06
* **Sitio publicado (GitHub Pages):** https://kenethlhu.github.io/2026ii-dsv-proyecto-4gs122-eq06/

## Estructura del proyecto

```text
docs/
├── README.md
├── index.html
├── catalogo.html
├── prestamo.html
├── creditos.html
├── menu.html
│
├── data/
│   ├── catalogo.json
│   └── cuenta.json
│
└── assets/
    ├── css/
    │   ├── base.css
    │   ├── tablas.css
    │   └── formularios.css
    │
    ├── js/
    │   ├── menu.js
    │   ├── catalogo.js
    │   └── prestamos.js
    │
    ├── fonts/
    │   └── Fuente tipográfica y licencia
    │
    └── img/
        └── logo-biblioteca.svg
```

## Cómo abrir el proyecto

### Sitio publicado (GitHub Pages)

Acceder al sitio web mediante el enlace de GitHub Pages indicado anteriormente.

El sitio se publicará desde la rama `main` y la carpeta `docs/` del repositorio.

### Ejecución local

1. Descargar o clonar el repositorio desde GitHub.
2. Abrir la carpeta `docs/` en Visual Studio Code.
3. Iniciar un servidor local utilizando la extensión Live Server.
4. Abrir `index.html` mediante Live Server para visualizar el sitio en el navegador.

**Importante:** El proyecto utiliza archivos JSON que se cargan mediante `fetch`. Por esta razón, debe ejecutarse desde un servidor HTTP local o GitHub Pages. Si se abre directamente con doble clic (`file://`), los datos no se cargarán correctamente.
