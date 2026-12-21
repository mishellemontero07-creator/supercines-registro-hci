# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** Completar el flujo principal de registro, permitiendo consultar condiciones, corregir errores y registrarse sin aceptar publicidad.
- **Historias:** HU-01, HU-02, HU-03, HU-05, HU-06, HU-11

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| HU-01 | Flujo simulado de registro por correo, validación básica del formulario, aceptación de términos, consulta visual de documentos y confirmación de éxito. No se guarda la contraseña. | Pendiente de revisión del equipo | Pendiente |
| HU-02 | Botón accesible del ojo para mostrar u ocultar la contraseña sin cambiar su contenido. | Pendiente de revisión del equipo | Pendiente |
| HU-03 | Validación de nombre, apellido, correo, contraseña y confirmación; muestra mensajes junto a los campos incorrectos y bloquea el avance. El celular sigue opcional y no se borran los valores al corregir errores. | Pendiente de revisión del equipo | Pendiente |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO: sí sin ayuda, sí con ayuda o no
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| En esta entrega se muestra solo la opción de correo; no se incluyen los métodos sociales del Figma. | Se deja por ahora | Alcance solicitado: solo HU-01; HU-04 y HU-10 corresponden a métodos sociales fuera de esta historia. |
| No se implementan el estado de error de términos ni la preferencia promocional interactiva. | Se deja por ahora | Alcance solicitado hasta ahora: HU-01, HU-02 y HU-03; las funciones pendientes corresponden a HU-06 y HU-11. |
| “Explorar películas” e “Ir a mi cuenta” aparecen desactivados en la confirmación. | Se deja por ahora | El criterio de HU-01 termina al mostrar el registro exitoso; no se definieron pantallas de destino para esas acciones. |
| El logotipo se representa con el texto “SUPERCINES”. | Se deja por ahora | El repositorio no incluye un archivo de logotipo independiente; se evitó crear un recurso gráfico aproximado. |
| Los mensajes de validación aparecen junto al campo después de interactuar con él; el formulario inicial conserva el estado visual del Figma. | Se deja por ahora | El criterio de HU-03 pide indicar errores y bloquear el avance; respuestas abiertas del P2 (n=48) pidieron instrucciones más claras y requisitos de contraseña más visibles. |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): TODO
- **Qué hace** (baja, media o alta): TODO

### Al cerrar: qué sigue y qué nos frena

TODO

<!-- Copien el bloque "Sprint 1" para los sprints 2, 3 y 4. -->
