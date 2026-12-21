
# 07. Tecnología

## Qué usamos y por qué

**Tecnología elegida:** La plantilla del curso.

Para desarrollar nuestro prototipo de Supercines utilizamos HTML, CSS y JavaScript, siguiendo la plantilla proporcionada por el profesor.

Utilizamos Visual Studio Code para trabajar en los archivos, GitHub Desktop para gestionar los cambios y GitHub Copilot como agente de inteligencia artificial para apoyar el desarrollo. También utilizamos ChatGPT como apoyo para comprender las instrucciones y revisar la documentación.

La aplicación se publicó mediante GitHub Pages.

Elegimos esta tecnología porque es sencilla de utilizar, no necesita procesos de compilación y permite crear una aplicación funcional basada en nuestro Figma.

**Ventaja:** Pudimos desarrollar y publicar el prototipo utilizando herramientas gratuitas, sin instalar frameworks adicionales.

**Limitación:** Al no utilizar un servidor ni una base de datos, el registro es una simulación. Los datos guardados mediante localStorage pertenecen al navegador y no se sincronizan entre dispositivos.

## Cómo se ejecuta

Para ejecutar el proyecto en una computadora:

1. Descargar o clonar el repositorio desde GitHub.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` en un navegador.
4. Probar el proceso de registro de Supercines.

También se puede acceder directamente desde el enlace público, sin descargar el proyecto.

La aplicación utiliza HTML, CSS y JavaScript, por lo que no es necesario instalar React, Vite ni herramientas de compilación.

## Cómo se publica

**Plataforma elegida:** GitHub Pages.

La aplicación fue publicada después de implementar y probar las seis historias de usuario correspondientes al Sprint 1.

Para realizar la publicación seguimos estos pasos:

1. Guardamos los cambios realizados en Visual Studio Code.
2. Utilizamos GitHub Desktop para crear los commits.
3. Subimos los cambios al repositorio mediante Push origin.
4. Ingresamos al repositorio en GitHub.
5. Abrimos Settings > Pages.
6. Configuramos la publicación desde la rama `main` y la carpeta `/(root)`.
7. Guardamos la configuración y comprobamos el funcionamiento desde el enlace público.

**URL pública:** https://mishellemontero07-creator.github.io/supercines-registro-hci/

**Repositorio:** https://github.com/mishellemontero07-creator/supercines-registro-hci

**Estado de publicación:** Publicada y comprobada.

Se verificó que la aplicación permite realizar el registro completo desde el enlace público, tanto en computadora como en un celular real.

Los siguientes cambios del proyecto podrán publicarse mediante nuevos commits y push al repositorio.

## Qué tendría que saber otra persona para seguir

El proyecto está organizado en las siguientes carpetas y archivos:

- `index.html`: contiene la estructura principal de la aplicación.
- `css/`: contiene los estilos, colores y características visuales.
- `js/`: contiene la lógica de navegación, formularios y validaciones.
- `docs/`: contiene la documentación del proyecto.
- `docs/figma/`: contiene las capturas utilizadas como referencia visual.
- `docs/DESIGN.md`: define los colores, componentes y reglas visuales.
- `docs/04-backlog.md`: contiene las historias de usuario y la planificación de sprints.
- `docs/05-sprints.md`: registra las funcionalidades desarrolladas y las pruebas realizadas.
- `docs/06-ia.md`: documenta cómo utilizamos la inteligencia artificial.
- `prompts/`: contiene las instrucciones proporcionadas por el profesor para trabajar con agentes de IA.
- `AGENTS.md`: contiene las reglas que debe seguir el agente durante el desarrollo.

### Almacenamiento de datos

Utilizamos `localStorage` para conservar información no sensible del registro y simular la creación de una cuenta.

El prototipo no utiliza una base de datos real ni está conectado a los servidores de Supercines.

Las contraseñas no se guardan en localStorage. Su validación se realiza durante la interacción con el formulario.

### Continuación del proyecto

Para continuar el desarrollo, otra persona deberá revisar primero `AGENTS.md`, los documentos de `docs/` y las capturas del Figma.

Después podrá implementar nuevas historias del backlog, respetando el diseño y actualizando la documentación de los cambios.

No se deben subir claves, tokens, contraseñas ni información privada al repositorio.