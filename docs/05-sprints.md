# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** Completar el flujo principal de registro, permitiendo consultar condiciones, corregir errores y registrarse sin aceptar publicidad.
- **Historias:** HU-01, HU-02, HU-03, HU-05, HU-06, HU-11

### Pruebas manuales del Sprint 1

Se realizaron pruebas manuales de las seis historias implementadas:

- **HU-01:** Se completó correctamente el registro con correo electrónico y se mostró la pantalla de confirmación.
- **HU-02:** Se comprobó que es posible mostrar y ocultar la contraseña sin modificarla.
- **HU-03:** Se verificaron las validaciones de los campos y que el formulario permite avanzar cuando los datos son correctos.
- **HU-05:** Se consultaron los Términos y Condiciones y la Política de Privacidad, y se regresó sin perder la información.
- **HU-06:** Se comprobó que aparece un mensaje de error al intentar registrarse sin aceptar los términos obligatorios.
- **HU-11:** Se confirmó que las promociones son opcionales y que se puede crear una cuenta sin aceptarlas.

Las seis historias quedaron marcadas como **Hecha** después de las pruebas manuales. Todavía está pendiente comprobar el funcionamiento desde el enlace público de GitHub Pages en un celular real.


### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| HU-01 | Flujo simulado de registro por correo, validación básica del formulario, aceptación de términos, consulta visual de documentos y confirmación de éxito. No se guarda la contraseña. | Gabriela Montero (prueba manual) | Ver historial de GitHub |
| HU-02 | Botón accesible del ojo para mostrar u ocultar la contraseña sin cambiar su contenido. | Gabriela Montero (prueba manual) | Ver historial de GitHub |
| HU-03 | Validación de nombre, apellido, correo, contraseña y confirmación; muestra mensajes junto a los campos incorrectos y bloquea el avance. El celular sigue siendo opcional y no se borran los valores al corregir errores. | Gabriela Montero (prueba manual) | Ver historial de GitHub |
| HU-05 | Consulta de Términos y Condiciones y Política de Privacidad; al regresar se conservan los datos ingresados y las selecciones obligatorias y opcionales. | Gabriela Montero (prueba manual) | Ver historial de GitHub |
| HU-06 | Al intentar crear la cuenta sin aceptar los términos obligatorios, se resalta la sección y se muestra el mensaje exacto del Figma; el error desaparece al corregirlo. | Gabriela Montero (prueba manual) | Ver historial de GitHub |
| HU-11 | Separación visual entre consentimiento obligatorio y promociones opcionales; permite completar el registro con promociones activadas o desactivadas. La selección se guarda como booleano junto con los datos no sensibles; nunca la contraseña. | Gabriela Montero (prueba manual) | Ver historial de GitHub |


### Pruebas automáticas de funcionamiento

Se ejecutaron pruebas automatizadas en el navegador. El guardado se interceptó durante las pruebas para no modificar el `localStorage` existente.

| Historia / flujo | Resultado comprobado |
|---|---|
| HU-05 | Se consultaron ambos documentos y se regresó al registro; los campos y las dos selecciones se conservaron. |
| HU-06 | Sin aceptación, se mostró el mensaje exacto “Debes aceptar los Términos y Condiciones y la Política de Privacidad para crear tu cuenta.”, se resaltó la sección y no se guardó ni completó el registro. Al aceptar, el error desapareció y se pudo continuar. |
| HU-11 | El registro terminó correctamente con promociones activadas y también desactivadas; se capturó la preferencia correspondiente en ambos casos. |
| Regresión HU-01, HU-02 y HU-03 | Se completó el registro válido; se comprobaron nombre vacío, correo inválido, contraseña corta y confirmación distinta, el celular opcional y que mostrar/ocultar la contraseña no cambia su contenido. El objeto de registro no incluyó la contraseña. |
| Vista móvil | A 390 px no hubo desbordamiento horizontal; la casilla y el botón de crear cumplieron el objetivo táctil mínimo de 44 px y se mostró el error legal. |

### Prueba con el equipo vecino (ficha de la clase)
En esta etapa no se realizó una nueva prueba con el equipo vecino. Se documentaron las pruebas automatizadas y las pruebas manuales del flujo de registro realizadas durante el desarrollo.

No se reportan resultados de participantes que no hayan realizado la prueba.


### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| En esta entrega se muestra solo la opción de correo; no se incluyen los métodos sociales del Figma. | Se deja por ahora | Alcance del Sprint 1: HU-04 y HU-10 corresponden a métodos sociales fuera de este sprint. |
| “Explorar películas” e “Ir a mi cuenta” aparecen desactivados en la confirmación. | Se deja por ahora | El criterio de HU-01 termina al mostrar el registro exitoso; no se definieron pantallas de destino para esas acciones. |
| El logotipo se representa con el texto “SUPERCINES”. | Se deja por ahora | El repositorio no incluye un archivo de logotipo independiente; se evitó crear un recurso gráfico aproximado. |
| Los mensajes de validación aparecen junto al campo después de interactuar con él; el formulario inicial conserva el estado visual del Figma. | Se deja por ahora | El criterio de HU-03 pide indicar errores y bloquear el avance; respuestas abiertas del P2 (n=48) pidieron instrucciones más claras y requisitos de contraseña más visibles. |


### Fidelidad al cerrar el sprint

- **Cómo se ve:** Media. Se conservaron las pantallas principales, la estructura del registro y los colores del Figma, aunque existen diferencias visuales documentadas.
- **Qué hace:** Alta dentro del alcance del Sprint 1. Las seis historias implementadas pasaron las pruebas manuales realizadas.

### Al cerrar: qué sigue y qué nos frena

Se completaron las seis historias del Sprint 1 y se publicó la aplicación en GitHub Pages.

Queda pendiente comprobar el funcionamiento desde un celular físico y terminar la revisión final de accesibilidad y documentación. Los métodos de registro social y otras funcionalidades permanecen fuera del alcance de esta entrega.


### Al cerrar: qué sigue y qué nos frena

TODO

<!-- Copien el bloque "Sprint 1" para los sprints 2, 3 y 4. -->
## Consideraciones para las pruebas finales

Antes de realizar la entrega del proyecto, es importante comprobar que las funcionalidades implementadas respondan correctamente a las necesidades identificadas durante las etapas anteriores.

Se deben considerar los siguientes aspectos:

- Verificar que el formulario de registro se visualice correctamente.
- Comprobar que los campos obligatorios tengan sus respectivas validaciones.
- Revisar el funcionamiento de la opción para mostrar y ocultar la contraseña.
- Comprobar que los mensajes de error sean claros y comprensibles.
- Verificar que las preferencias de promociones puedan seleccionarse correctamente.
- Revisar que la aplicación se adapte a diferentes tamaños de pantalla, tanto en celulares como en computadores.

Estas comprobaciones permitirán identificar posibles errores antes de la presentación final y asegurar una mejor experiencia para los usuarios.
