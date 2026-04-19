# CinePlus — Tarea Unidad 1

## Datos del Estudiante

| Campo       | Detalle           |
|-------------|-------------------|
| **Nombre**  | Shelton Carvallo  |
| **Proyecto**| CinePlus          |
| **Fecha**   | Abril 2026        |

---

## Descripcion

CinePlus es una aplicacion web estatica de cartelera de cine desarrollada en español. Permite consultar peliculas en cartelera, ver su informacion detallada, reproducir trailers y contactar al cine mediante un formulario.

---

## Funcionalidades Implementadas

### 1. Listado de Peliculas (`index.html`)
- Carga dinamica del catalogo mediante **jQuery AJAX** desde `data/peliculas.json`.
- Muestra un **spinner de carga** animado mientras se obtienen los datos (4 segundos simulados).
- Cada pelicula se renderiza en una **tarjeta Bootstrap** con poster, titulo y generos.
- Muestra mensaje de error si el archivo JSON no puede cargarse.

### 2. Deteccion de Estrenos y Precios Diferenciados
- Logica automatica que determina si una pelicula es **estreno** (lanzada hace 30 dias o menos).
- Las peliculas en estreno muestran un badge **"ESTRENO"** (amarillo) y precio especial (`$6.50`).
- Las peliculas regulares muestran badge **"En cartelera"** (gris) y precio normal (`$4.00`).
- El precio y el estado se reflejan tanto en el listado como en la pagina de detalle.

### 3. Modal de Trailer (`index.html`)
- Boton **"Ver trailer"** en cada tarjeta que abre un modal de Bootstrap con el trailer de YouTube embebido.
- El iframe del modal se limpia automaticamente al cerrar, deteniendo la reproduccion del video.

### 4. Pagina de Detalle (`pages/detalle.html`)
- Lee el parametro `?id=` desde la URL con `URLSearchParams`.
- Re-fetcha `peliculas.json` y muestra: titulo, trailer (iframe 16:9), poster, sinopsis y generos.
- Aplica la misma logica de estreno/precio con alerta visual adicional para peliculas en estreno.
- Boton para **volver al inicio**.

### 5. Formulario de Contacto (`pages/contacto.html`)
- Formulario con campos: Nombre, Correo electronico y Mensaje.
- Validacion **HTML5 nativa** (campos requeridos, formato de email).
- Al enviar exitosamente muestra una alerta de exito con efecto `fadeIn` que desaparece a los 3 segundos.
- Limpia el formulario automaticamente tras el envio.

### 6. Catalogo de Peliculas (`data/peliculas.json`)
- 8 peliculas con la siguiente estructura de datos:
  - `id`, `titulo`, `generos` (array), `imagen`, `sinopsis`, `trailer` (URL embed YouTube)
  - `estreno` (fecha ISO), `precios` con valores diferenciados `estreno` / `normal`

---

## Tecnologias Utilizadas

| Tecnologia       | Version  | Uso                        |
|------------------|----------|----------------------------|
| HTML5            | —        | Estructura de paginas      |
| CSS3             | —        | Estilos personalizados     |
| Bootstrap        | 5.3.2    | Componentes y layout       |
| jQuery           | 3.6.4    | AJAX y manipulacion del DOM|
| JavaScript (ES6) | —        | Logica del negocio         |

Todas las dependencias se cargan desde **CDN**, sin instalacion local.

---

## Estructura del Proyecto

```
TareaUnidad1/
├── index.html              # Pagina principal — listado de peliculas
├── css/
│   └── style.css           # Estilos personalizados
├── js/
│   └── app.js              # Logica AJAX, deteccion de estrenos, modal
├── data/
│   └── peliculas.json      # Fuente de datos
├── img/
│   ├── dune.jpg
│   ├── avengers-endgame.webp
│   └── ...                 # Posters de peliculas
└── pages/
    ├── detalle.html        # Pagina de detalle de pelicula
    └── contacto.html       # Pagina de contacto
```

---

## Instrucciones de Uso

> **Importante:** La pagina usa jQuery AJAX para cargar el JSON, por lo que **no puede abrirse directamente como archivo** (`file://`). Debe servirse a traves de HTTP.

### Opcion 1 — Python (recomendado, sin instalacion extra)

```bash
python -m http.server 8080 --directory TareaUnidad1
```

Luego abre en el navegador: [http://localhost:8080](http://localhost:8080)

### Opcion 2 — Node.js / npx

```bash
npx serve TareaUnidad1
```

---

## Flujo de Navegacion

1. **Inicio** (`index.html`) — espera el spinner y explora las tarjetas de peliculas.
2. Haz clic en **"Ver trailer"** para ver el trailer en el modal sin salir de la pagina.
3. Haz clic en **"Ver mas"** para ir a la pagina de detalle con sinopsis completa y precio.
4. Desde cualquier pagina puedes ir a **Contacto** para enviar un mensaje.

---

## Agregar una Pelicula

1. Agrega el poster en `TareaUnidad1/img/`.
2. Agrega un nuevo objeto al final de `TareaUnidad1/data/peliculas.json` con un `id` unico:

```json
{
  "id": 9,
  "titulo": "Nombre de la Pelicula",
  "generos": ["Genero1", "Genero2"],
  "imagen": "nombre-imagen.jpg",
  "sinopsis": "Descripcion de la pelicula...",
  "trailer": "https://www.youtube.com/embed/CODIGO_VIDEO",
  "estreno": "2026-04-19",
  "precios": {
    "estreno": 6.50,
    "normal": 4.00
  }
}
```
