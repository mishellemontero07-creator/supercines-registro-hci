
# 07. Tecnología

## Qué usamos y por qué

**Tecnología elegida:** La plantilla del curso.

Para desarrollar nuestro prototipo de Supercines decidimos utilizar HTML, CSS y JavaScript, siguiendo la plantilla proporcionada por el profesor.

Utilizamos Visual Studio Code para trabajar en los archivos, GitHub Desktop para gestionar los cambios y GitHub Copilot como agente de inteligencia artificial para apoyar el desarrollo.

La aplicación se publicará mediante GitHub Pages.

Elegimos esta tecnología porque es sencilla de utilizar, no necesita procesos de compilación y permite crear una aplicación funcional basada en nuestro Figma.

**Ventaja:** Podemos desarrollar y publicar el prototipo utilizando herramientas gratuitas, sin instalar frameworks adicionales.

**Limitación:** Al no utilizar un servidor ni una base de datos, el registro será una simulación. Los datos guardados mediante localStorage pertenecen al navegador y no se sincronizan entre dispositivos.

## Cómo se ejecuta

Para ejecutar el proyecto en una computadora:

1. Descargar o clonar el repositorio desde GitHub.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` en un navegador.
4. Probar el proceso de registro de Supercines.

La plantilla utiliza HTML, CSS y JavaScript, por lo que no necesita instalar React, Vite ni herramientas de compilación.

## Cómo se publica

**Plataforma elegida:** GitHub Pages.

La publicación se realizará cuando terminemos de implementar y probar el Sprint 1.

Los pasos serán:

1. Guardar los cambios realizados en Visual Studio Code.
2. Abrir GitHub Desktop y crear un commit.
3. Seleccionar "Push origin" para enviar los cambios a GitHub.
4. Entrar al repositorio en GitHub.
5. Abrir Settings > Pages.
6. Configurar la publicación desde la rama `main` y la carpeta `/ (root)`.
7. Guardar los cambios y comprobar que la aplicación funcione desde la URL pública.

Después de publicar, los nuevos cambios se enviarán mediante GitHub Desktop para actualizar la aplicación.

**Estado actual:** 
**URL pública:** https://mishellemontero07-creator.github.io/supercines-registro-hci/

**Estado de publicación:** Publicada mediante GitHub Pages, desde la rama `main` y la carpeta `/(root)`.

## Qué tendría que saber otra persona para seguir

El proyecto está organizado en las siguientes carpetas y archivos:

- `index.html`: contiene la estructura principal de la aplicación.
- `css/`: contiene los estilos, colores y características visuales.
- `js/`: contiene la lógica de navegación, formularios y validaciones.
- `docs/`: contiene la documentación del proyecto.
- `docs/figma/`: contiene las capturas del prototipo original y mejorado.
- `docs/DESIGN.md`: define los colores, componentes y reglas visuales.
- `docs/04-backlog.md`: contiene las historias de usuario y la planificación de sprints.
- `docs/05-sprints.md`: registra las funcionalidades desarrolladas y las pruebas.
- `docs/06-ia.md`: documenta cómo utilizamos la inteligencia artificial.
- `prompts/`: contiene las instrucciones proporcionadas por el profesor para trabajar con agentes de IA.
- `AGENTS.md`: contiene las reglas que debe seguir el agente durante el desarrollo.

### Almacenamiento de datos

Utilizaremos `localStorage` para conservar los datos necesarios del registro y simular la creación de una cuenta.

El prototipo no utilizará una base de datos real ni estará conectado a los servidores de Supercines.

No se guardarán contraseñas en localStorage ni se enviarán datos personales a servicios externos. La validación de contraseña se realizará únicamente durante la interacción con el formulario.

### Continuación del proyecto

Para continuar el desarrollo, otra persona deberá revisar primero `AGENTS.md`, los documentos de `docs/` y las capturas del Figma.

Después podrá implementar nuevas historias del backlog, respetando el diseño y actualizando la documentación de los cambios.

No se deben subir claves, tokens, contraseñas ni información privada al repositorio.
