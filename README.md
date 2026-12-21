
**Aplicación publicada:** https://mishellemontero07-creator.github.io/supercines-registro-hci/

# Supercines — Rediseño del registro

Proyecto de Interacción Humano-Computador (HCI) — UDLA  
NRC 5447 | Equipo 04 | Progreso 3

**Integrantes:** Gabriela Montero, María Emilia Salazar, Camilo Pozo y Carlos Lara.

**Repositorio:** https://github.com/mishellemontero07-creator/supercines-registro-hci

## Descripción del proyecto

Nuestro proyecto consiste en mejorar el proceso de registro de Supercines. Durante el Progreso 1 identificamos problemas de usabilidad, especialmente un mensaje de error técnico que dificultaba comprender por qué no se podía completar el registro.

En el Progreso 2 realizamos la investigación con usuarios y diseñamos una propuesta mejorada en Figma. Para el Progreso 3 desarrollamos una versión web funcional del Sprint 1.

## Funcionalidades implementadas

- HU-01: Registro simulado mediante correo electrónico.
- HU-02: Mostrar y ocultar contraseña.
- HU-03: Validación de campos y mensajes claros.
- HU-05: Consulta de documentos legales sin perder datos.
- HU-06: Error comprensible cuando no se aceptan los términos obligatorios.
- HU-11: Promociones opcionales, separadas de las condiciones obligatorias.

El registro es una simulación educativa. No crea cuentas reales de Supercines ni se conecta con sus servidores.

## Tecnologías utilizadas

- HTML, CSS y JavaScript.
- Visual Studio Code.
- GitHub Desktop y GitHub.
- GitHub Copilot como apoyo al desarrollo.
- GitHub Pages para publicar la aplicación.
- localStorage para guardar información no sensible del registro.

No se almacenan contraseñas en localStorage.

## Cómo ejecutar la aplicación

La forma más sencilla es abrir la aplicación publicada:

https://mishellemontero07-creator.github.io/supercines-registro-hci/

También se puede descargar o clonar este repositorio y abrir el archivo `index.html` en un navegador.

No es necesario instalar frameworks ni compilar el proyecto.

## Documentación

| Documento | Contenido |
|---|---|
| [00-proyecto.md](docs/00-proyecto.md) | Problema y alcance |
| [01-persona.md](docs/01-persona.md) | Persona y necesidades |
| [02-investigacion.md](docs/02-investigacion.md) | Investigación del Progreso 2 |
| [03-figma.md](docs/03-figma.md) | Pantallas y diseño |
| [DESIGN.md](docs/DESIGN.md) | Reglas visuales |
| [04-backlog.md](docs/04-backlog.md) | Historias de usuario |
| [05-sprints.md](docs/05-sprints.md) | Desarrollo y pruebas del Sprint 1 |
| [06-ia.md](docs/06-ia.md) | Declaración del uso de IA |
| [07-tecnologia.md](docs/07-tecnologia.md) | Implementación y publicación |

## Prototipo de Figma

https://www.figma.com/make/BbPutHv9XRXgolchIdYyVF/Prototipo-de-Registro-Supercines

## Pruebas

Se realizaron pruebas automatizadas con apoyo de Copilot y pruebas manuales del flujo de registro, las validaciones, los documentos legales, la aceptación obligatoria y las promociones opcionales.

La aplicación fue publicada en GitHub Pages. La comprobación en un celular físico queda como validación adicional.

## Alcance

Esta entrega incluye únicamente las seis historias del Sprint 1. No implementa registro social real, correos de confirmación, compra de entradas ni autenticación con servidores.
