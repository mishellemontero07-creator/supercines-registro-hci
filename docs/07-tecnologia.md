
# 07. Tecnología

## Qué usamos y por qué

Para desarrollar nuestro prototipo de registro de Supercines utilizamos HTML, CSS y JavaScript, siguiendo la plantilla proporcionada por el profesor.

También utilizamos Visual Studio Code para trabajar en los archivos, GitHub Desktop para gestionar los cambios y GitHub Copilot como herramienta de inteligencia artificial para apoyar el desarrollo.

Elegimos estas tecnologías porque son sencillas de utilizar, no necesitan procesos de compilación y permiten desarrollar una aplicación web funcional basada en nuestro prototipo de Figma.

**Ventajas:**
- Son herramientas accesibles y gratuitas.
- No requieren instalar frameworks adicionales.
- Permiten modificar y probar rápidamente la aplicación.
- Facilitan la publicación mediante GitHub Pages.

**Limitaciones:**

Al no utilizar un servidor ni una base de datos, el registro funciona como una simulación. Los datos almacenados mediante `localStorage` pertenecen al navegador y no se sincronizan entre dispositivos.

## Cómo se ejecuta

Para ejecutar el proyecto en una computadora:

1. Descargar o clonar el repositorio desde GitHub.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir el archivo `index.html` en un navegador.
4. Probar el proceso de registro y las funcionalidades disponibles.

La aplicación utiliza HTML, CSS y JavaScript, por lo que no necesita instalar React, Vite ni herramientas de compilación.

## Cómo se publica

**Plataforma elegida:** GitHub Pages.

Para publicar o actualizar la aplicación:

1. Guardar los cambios realizados en los archivos del proyecto.
2. Crear un commit con los cambios.
3. Enviar los cambios al repositorio de GitHub.
4. Entrar al repositorio y abrir Settings > Pages.
5. Configurar la publicación desde la rama `main` y la carpeta `/ (root)`.
6. Guardar la configuración.
7. Esperar a que GitHub Pages publique la aplicación.
8. Abrir la URL pública y comprobar que funcione correctamente.

La URL pública de la aplicación se agregará a este documento una vez que la publicación esté configurada y verificada.

**Estado de publicación:** pendiente de verificar.

## Qué tendría que saber otra persona para continuar

El proyecto está organizado en las siguientes carpetas y archivos:

- `index.html`: contiene la estructura principal de la aplicación.
- `css/`: contiene los estilos y características visuales.
- `js/`: contiene la lógica de navegación, formularios y validaciones.
- `img/`: contiene las imágenes utilizadas en la aplicación.
- `docs/`: contiene la documentación del proyecto.
- `docs/figma/`: contiene las capturas del prototipo original y mejorado.
- `docs/DESIGN.md`: define los colores, componentes y reglas visuales.
- `docs/04-backlog.md`: contiene las historias de usuario y la planificación.
- `docs/05-sprints.md`: registra las funcionalidades desarrolladas y las pruebas.
- `docs/06-ia.md`: documenta el uso de inteligencia artificial.
- `prompts/`: contiene las instrucciones utilizadas durante el desarrollo.
- `AGENTS.md`: contiene las reglas que debe seguir el agente durante el desarrollo.

### Almacenamiento de datos

Utilizamos `localStorage` para conservar los datos necesarios del registro y simular la creación de una cuenta.

El prototipo no utiliza una base de datos real ni está conectado a los servidores de Supercines.

No se deben guardar contraseñas en `localStorage` ni subir datos personales, claves o tokens al repositorio.

### Continuación del proyecto

Para continuar el desarrollo, otra persona deberá revisar primero `AGENTS.md`, los documentos de `docs/` y las capturas del prototipo de Figma.

Después podrá implementar nuevas historias del backlog, respetando el diseño y actualizando la documentación de los cambios.

Es importante comprobar que la aplicación siga funcionando después de cada modificación.
