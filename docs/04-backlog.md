
# 04. Backlog (Taller ágil, semana 11)

## Información del proyecto

**Proyecto:** Rediseño del proceso de registro de Supercines.

**Equipo 04:** Gabriela Montero, María Emilia Salazar, Camilo Pozo y Carlos Lara.

- **Product Owner:** Carlos Lara.
- **Scrum Master:** María Emilia Salazar.

Los roles anteriores corresponden al Sprint 1, según la planificación del Taller ágil.

Este backlog contiene las 12 historias de usuario que definimos para el Progreso 3. Para la entrega actual se implementará únicamente el Sprint 1.

## Backlog de historias de usuario

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| HU-01 | Como cliente nuevo, quiero registrarme con mi correo para crear una cuenta sin redes sociales. | Dado un formulario válido y los términos aceptados, cuando creo mi cuenta, entonces se muestra la pantalla de registro exitoso. | Encuestas P2 y registro tradicional del prototipo mejorado (n=48). | Debe | L | 1 | HECHA |
| HU-02 | Como cliente nuevo, quiero mostrar u ocultar mi contraseña para evitar errores. | Dada una contraseña ingresada, cuando presiono el ícono del ojo, entonces cambia su visibilidad sin modificarla. | Encuestas P2: mejoras del formulario y requisitos de contraseña (n=48). | Debería | S | 1 | HECHA|
| HU-03 | Como cliente nuevo, quiero conocer los requisitos de los campos para evitar errores. | Dado un formulario con datos incorrectos, cuando intento continuar, entonces se indican los errores y se bloquea el avance. | Encuestas P2: validación de campos y contraseña (n=48). | Debe | M | 1 | HECHA |
| HU-04 | Como cliente nuevo, quiero registrarme con Google para ahorrar tiempo. | Dada la pantalla de registro, cuando autorizo mi cuenta de Google, entonces se cargan mis datos y puedo continuar. | Encuestas P2: 30 de 48 participantes (62,5 %) prefirieron Google. | Debería | L | 2 | No esta vez |
| HU-05 | Como cliente nuevo, quiero consultar los términos y la política de privacidad sin perder mi progreso para decidir si los acepto. | Dado que el cliente ha ingresado información en el formulario de registro, cuando consulta los Términos y Condiciones o la Política de Privacidad y regresa al formulario, entonces sus datos y selecciones se conservan. | Línea base P2: dificultad observada en Carlos al consultar los términos (n=2). | Debe | M | 1 | HECHA |
| HU-06 | Como cliente nuevo, quiero recibir mensajes de error claros para saber qué corregir. | Dados los términos sin aceptar, cuando intento registrarme, entonces se resalta la sección y se indica qué debo corregir. | Encuestas P2: 21 de 48 no identificaron inmediatamente cómo continuar después del error. | Debe | S | 1 | HECHA |
| HU-07 | Como cliente nuevo, quiero recibir un correo para confirmar mi registro. | Dado un registro válido, cuando creo mi cuenta, entonces recibo un correo de confirmación. | Entrevistas P2: sugerencia de confirmación por correo (n=3). | Debería | M | 3 | No esta vez |
| HU-08 | Como cliente nuevo, quiero conocer el medio de envío de promociones para decidir si las acepto. | Dado el formulario, cuando consulto las promociones, entonces veo su medio de envío. | Entrevistas P2: dudas sobre el medio de recepción de promociones (n=3). | Debería | S | 3 | No esta vez |
| HU-09 | Como cliente registrado, quiero cambiar mis preferencias para controlar la publicidad que recibo. | Dada una cuenta activa, cuando cambio y guardo mi preferencia, entonces se mantiene al volver a ingresar. | Informe de funcionamiento de la solución del P2. | Podría | M | 4 | No esta vez |
| HU-10 | Como cliente nuevo, quiero registrarme con Apple o Facebook para ahorrar tiempo. | Dada la pantalla de registro, cuando autorizo mi cuenta de Apple o Facebook, entonces se cargan mis datos y puedo continuar. | Encuestas P2 y prototipo mejorado (n=48). | Debería | L | 2 | No esta vez |
| HU-11 | Como cliente, quiero diferenciar los requisitos obligatorios de las promociones para registrarme sin aceptar publicidad. | Dados los términos aceptados, cuando dejo las promociones desmarcadas, entonces puedo completar el registro. | Encuestas P2: 43 de 48 participantes (89,6 %) entendieron que las promociones eran opcionales. | Debe | S | 1 | HECHA |
| HU-12 | Como cliente, quiero visualizar textos claros y organizados para comprender fácilmente el registro. | Dado el formulario, cuando consulto las instrucciones, entonces los textos tienen mínimo 16 px y no se superponen. | Encuestas P2: comentarios sobre exceso de texto y necesidad de mejorar la legibilidad (n=48). | Debería | M | 4 | No esta vez |

### Prioridades y estados

- **Debe:** Funcionalidad indispensable para completar correctamente el registro.
- **Debería:** Mejora importante, pero no impide completar el flujo principal.
- **Podría:** Funcionalidad complementaria que puede incorporarse posteriormente.

Los estados utilizados son:

- **Pendiente:** Historia planificada que todavía no se ha implementado.
- **En curso:** Historia que está siendo desarrollada.
- **Hecha:** Historia implementada, probada y publicada.
- **No esta vez:** Historia que forma parte del backlog original, pero no se desarrollará en la entrega actual.

Los estados deberán actualizarse cuando terminemos de implementar y probar las funcionalidades.

## Plan de sprints

La planificación original contempla cuatro sprints. Sin embargo, según las indicaciones posteriores del profesor, para esta entrega solo se desarrollará el Sprint 1.

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 (7-13 dic. 2026) | Completar el flujo principal de registro, permitiendo consultar condiciones, corregir errores y registrarse sin aceptar publicidad. | HU-01, HU-02, HU-03, HU-05, HU-06, HU-11 |
| 2 | 13 (14-20 dic. 2026) | Agilizar el registro incorporando métodos como Google, Apple y Facebook. | HU-04, HU-10 |
| 3 | 14 (4-10 ene. 2027) | Incorporar la confirmación por correo y aclarar el medio de envío de promociones. | HU-07, HU-08 |
| 4 | 15 (11-17 ene. 2027) | Mejorar las preferencias de publicidad y la legibilidad de la interfaz. | HU-09, HU-12 |

Las fechas corresponden a la planificación presentada en el Taller ágil. El desarrollo de los sprints 2, 3 y 4 queda fuera de la entrega actual.

## Responsabilidades del Sprint 1

| Integrante | Historias asignadas |
|---|---|
| Carlos Lara | HU-01, HU-05 |
| María Emilia Salazar | HU-02, HU-06 |
| Gabriela Montero | HU-03, HU-05 |
| Camilo Pozo | HU-06, HU-11 |

Estas asignaciones corresponden a la planificación original del Taller ágil.

## Revisión INVEST

Durante el Taller ágil revisamos las historias de usuario a partir de la retroalimentación del equipo vecino.

Mejoramos la redacción de las historias y sus criterios de aceptación para que fueran más claros, específicos y comprobables.

Cada historia contiene una necesidad del usuario, un beneficio esperado y un resultado que se puede verificar durante las pruebas de funcionamiento.

## Alcance de la implementación

La entrega funcional del Sprint 1 se centrará en el registro con correo electrónico.

El usuario deberá poder:

1. Ingresar sus datos personales.
2. Consultar los requisitos de los campos.
3. Mostrar y ocultar su contraseña.
4. Continuar cuando el formulario sea válido.
5. Consultar Términos y Condiciones y Política de Privacidad.
6. Regresar al registro sin perder la información ingresada.
7. Recibir mensajes claros cuando falte aceptar una condición obligatoria.
8. Crear su cuenta sin aceptar promociones.
9. Visualizar una confirmación de registro exitoso.

El registro será simulado y utilizará almacenamiento local del navegador. No se desarrollará autenticación real ni conexión con los servidores de Supercines.

Las demás historias permanecen documentadas para mantener la trazabilidad del proyecto.

## Fuente

Taller grupal de metodologías ágiles - Progreso 3.

Equipo 04: Carlos Lara, María Emilia Salazar, Gabriela Montero y Camilo Pozo.

Documento elaborado el 6 de diciembre de 2026, a partir de la investigación del Progreso 2, el prototipo de Figma y la revisión INVEST.
