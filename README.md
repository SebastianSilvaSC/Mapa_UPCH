# Mapa Inteligente

Prototipo web de un mapa inteligente para orientar a estudiantes nuevos y docentes dentro de la sede SMP. Permite visualizar pabellones, consultar aulas por edificio, revisar disponibilidad, horarios, ubicacion y favoritos.

## Funcionalidades

- Mapa principal del campus con accesos a los pabellones A-M.
- Buscador por aula, salon o edificio.
- Panel de disponibilidad con aulas libres, proximas a liberarse y clases en curso.
- Vista de horarios semanal de lunes a viernes con dos cursos por dia.
- Detalle de edificio por piso y detalle de aula.
- Favoritos para guardar edificios o salones frecuentes.
- Navegacion movil tipo aplicacion.

## Tecnologias

- HTML
- CSS
- JavaScript
- Iconos desde Lucide CDN

## Estructura

```text
.
|-- index.html
|-- css/
|   `-- styles.css
|-- js/
|   `-- app.js
|-- assets/
|   |-- images/
|   |   |-- mapa-campus-smp.png
|   |   `-- aula-referencia-g101.png
|   `-- references/
|       |-- referencia-mapa-campus.png
|       `-- referencia-diseno-chatgpt.png
|-- docs/
|   `-- mapa-inteligente.pdf
|-- README.md
|-- .gitignore
`-- .gitattributes
```

## Como ejecutar

Abre `index.html` en el navegador.

Tambien puedes publicarlo con GitHub Pages porque es un sitio estatico. En GitHub:

1. Sube el repositorio.
2. Ve a `Settings > Pages`.
3. Selecciona la rama `main`.
4. Usa la carpeta `/root`.
5. Guarda la configuracion.

## Nota

El proyecto usa un CDN externo para cargar los iconos. Si se trabaja sin internet, los iconos pueden no mostrarse, pero el contenido principal seguira funcionando.
