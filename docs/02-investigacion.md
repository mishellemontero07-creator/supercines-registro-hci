
# 02. Investigación del Progreso 2

## Línea base (semana 7)

Durante el Progreso 2 realizamos una prueba cruzada del prototipo de Supercines para observar si los usuarios podían completar el registro, cuánto tiempo tardaban y qué errores encontraban.

| Tarea | Participantes (n) | Éxito (x de n) | Tiempo promedio | Errores | Observación |
|---|---|---|---|---|---|
| T1: Consultar términos y regresar | No se midió por separado | No se midió | No se midió | No se midió | Carlos pensó que el enlace de términos descargaba un archivo. |
| T2: Crear una cuenta sin aceptar publicidad | 2 | 2 de 2 | 2 min 2,5 s | 1 en total | Camilo completó el registro en 1 min 50 s sin errores. Carlos tardó 2 min 15 s y cometió un error. |
| T3: Corregir un error de registro | No se midió por separado | No se midió por separado | No se midió | No se midió | Carlos intentó continuar sin aceptar los términos, pero logró corregir el error gracias al mensaje mostrado. |

Las tres tareas se definieron para evaluar aspectos específicos del registro, pero no se realizaron mediciones independientes para cada una. Los tiempos y errores registrados corresponden a la prueba cruzada general de dos participantes.

**SUS de la interfaz original:** No se midió mediante el cuestionario SUS.

## Encuesta

- **Enlace al formulario:** https://docs.google.com/forms/d/1u6aNzaY_ab2Vlo0YMRDGih--eZdiYg_RPOixlqNuNKU/viewanalytics
- **Respuestas (n):** 48 participantes.
- **Instrumento:** Encuesta de usabilidad realizada mediante Google Forms, con preguntas de escala del 1 al 5, selección de opciones y respuestas abiertas.

El documento inicial registró 42 respuestas, pero el formulario y los resultados consolidados del Progreso 2 muestran 48. Por eso utilizamos el total actualizado.

### Perfil de los participantes

El grupo de edad más frecuente fue de 18 a 24 años, con 26 participantes (54,2 %).

Sobre la frecuencia de uso de aplicaciones para comprar entradas de cine:

- Nunca: 7 de 48 (14,6 %).
- Rara vez: 8 de 48 (16,7 %).
- Algunas veces: 14 de 48 (29,2 %).
- Frecuentemente: 9 de 48 (18,8 %).
- Muy frecuentemente: 10 de 48 (20,8 %).

Esto permitió recoger opiniones de personas con diferentes niveles de experiencia utilizando aplicaciones de compra de entradas.

### Resultados principales

| Aspecto evaluado | Resultado |
|---|---|
| Facilidad para completar el registro | 4,40/5 |
| Claridad entre términos obligatorios y promociones opcionales | 4,48/5 |
| Facilidad para encontrar y consultar términos y privacidad | 4,31/5 |
| Comprensión de los términos y la política de privacidad | 4,38/5 |
| Claridad del mensaje de error | 4,35/5 |
| Satisfacción general con el registro | 4,42/5 |

Los promedios corresponden a las 48 respuestas del formulario, utilizando una escala de 1 a 5.

### Comprensión de las promociones opcionales

- 43 de 48 participantes (89,6 %) entendieron que podían registrarse sin aceptar promociones.
- 3 participantes respondieron que no.
- 2 participantes indicaron que no estaban seguros.

Aunque la mayoría comprendió esta diferencia, los resultados muestran que todavía era importante reforzar la separación visual entre los términos obligatorios y la publicidad opcional.

Por eso decidimos mantener dos bloques claramente diferenciados: "Necesario" y "Opcional".

### Claridad de los errores

La claridad del mensaje de error obtuvo un promedio de 4,35/5.

En el informe consolidado también registramos que:

- 27 de 48 participantes (56,3 %) supieron inmediatamente cómo continuar después del error.
- 18 necesitaron revisar la pantalla.
- 3 no supieron cómo continuar.

Estos resultados respaldaron nuestra decisión de mostrar mensajes específicos que indiquen qué debe corregirse, en lugar de presentar códigos técnicos.

### Facilidad de uso

Cuando preguntamos si podrían completar el registro sin ayuda de otra persona:

- 33 de 48 participantes (68,8 %) respondieron "Sí".
- 11 de 48 (22,9 %) respondieron "Probablemente sí".
- Los 4 restantes eligieron respuestas negativas o de duda.

Aunque la mayoría consideró que podría completar el proceso, decidimos mantener instrucciones claras y pasos fáciles de seguir.

### Métodos de registro preferidos

| Método | Participantes | Porcentaje |
|---|---|---|
| Continuar con Google | 30 | 62,5 % |
| Correo electrónico y contraseña | 13 | 27,1 % |
| Continuar con Apple | 9 | 18,8 % |
| Continuar con Facebook | 5 | 10,4 % |
| Me es indiferente | 6 | 12,5 % |

La pregunta permitió seleccionar más de una alternativa, por lo que las cantidades no suman 48.

Google fue la opción más seleccionada. En las respuestas abiertas aparecieron razones relacionadas con la rapidez, la comodidad y la facilidad de utilizar datos guardados.

Esto justificó incorporar opciones de registro social en el prototipo mejorado, sin eliminar el registro tradicional con correo electrónico.

### Respuestas abiertas

Los participantes también pudieron explicar qué mejorarían y qué les generó confusión.

Entre las sugerencias encontramos:

- Reducir textos extensos.
- Mejorar la claridad de algunas instrucciones.
- Hacer más visibles los requisitos de contraseña.
- Facilitar la lectura de los términos.
- Mantener un registro rápido y sencillo.

En la pregunta sobre cambios, 13 participantes respondieron exactamente "Nada", aunque también se registraron otras respuestas similares y sugerencias específicas.

Estos comentarios ayudaron a identificar aspectos que todavía podían mejorar.

## Entrevistas

Realizamos tres entrevistas con usuarios para conocer su experiencia utilizando nuestro prototipo.

Les pedimos crear una cuenta, consultar los términos, decidir sobre las promociones y observar el mensaje de error. Después realizamos preguntas sobre la claridad del proceso y las mejoras que propondrían.

| Id | Perfil (sin nombre) | Tarea que hizo | Hallazgo principal | Cita textual |
|---|---|---|---|---|
| E1 | Participante 1 | Revisó el formulario, términos, promociones y error | Comprendió las instrucciones. Sugirió aclarar el medio de las promociones e incorporar Google o Apple. | "En la primera pantalla la de la creación de la cuenta se entiende perfectamente cada campo con lo que debe ir." |
| E2 | Participante 2 | Probó el registro y revisó las condiciones y los errores | Consideró claro el formulario. Recomendó agregar confirmación por correo y posiblemente SMS. | "Es un mensaje bastante claro que te está guiando paso a paso de que te falta algo previo a crear tu cuenta." |
| E3 | Participante 3 | Recorrió el formulario y consultó los términos | Identificó los pasos, consultó las condiciones y llegó a la pantalla de cuenta creada. | "Me parece algo importante ya que puedo entrar y ver cuáles son los términos y condiciones para aceptar." |

Las citas se obtuvieron de las transcripciones de las entrevistas. En la entrevista 3, la respuesta final sobre el mensaje de error quedó incompleta.

### Evidencias

Los videos de las entrevistas se encuentran en:

- Video E1: https://youtu.be/A5sNGZwuocs
- Video E2: https://youtu.be/RAS1K0vXk5A
- Video E3: https://youtu.be/0SseOlijQRw

Los enlaces se conservan según el documento de entrevistas. La identificación de los participantes de la tabla corresponde a los números anunciados en las grabaciones transcritas y debe contrastarse con los videos.

### Hallazgos de las entrevistas

**Participante 1:** Comprendió los campos del formulario, las condiciones obligatorias y las promociones opcionales. Sugirió facilitar el registro mediante Google o Apple y aclarar por qué medio llegarían las promociones.

**Participante 2:** Consideró sencillo el proceso y comprendió el mensaje de error. Destacó la posibilidad de mostrar u ocultar la contraseña. Su principal sugerencia fue agregar confirmación de cuenta mediante correo electrónico y posiblemente SMS.

**Participante 3:** Comprendió los pasos del registro, pudo consultar los Términos y Condiciones y regresar al proceso. Consideró útil que los enlaces estuvieran resaltados y que la información se presentara paso a paso.

## Hallazgos repetidos

Al comparar las encuestas, las entrevistas y las pruebas realizadas, identificamos cuatro necesidades principales:

1. **Separar las condiciones obligatorias de la publicidad opcional.** El 89,6 % de los encuestados comprendió esta diferencia, pero algunos todavía mostraron dudas. Por eso mantuvimos bloques visuales separados y permitimos continuar sin aceptar promociones.

2. **Mejorar los mensajes de error.** El error original "IsTermsAndPrivacy" no ayudaba al usuario a comprender qué debía corregir. En el nuevo prototipo utilizamos mensajes claros que indican qué falta para continuar.

3. **Facilitar la consulta de términos y privacidad.** Durante la prueba cruzada encontramos confusión sobre los enlaces. Por eso agregamos pantallas para consultar ambos documentos y regresar al registro sin perder los datos.

4. **Reducir el esfuerzo del registro.** Los participantes valoraron la rapidez y la facilidad del proceso. Esto justificó ofrecer métodos alternativos y mejorar las instrucciones, los campos y los requisitos de contraseña.

## Validación de la versión de Figma

Durante el Progreso 2 mejoramos el prototipo de registro incorporando:

- Registro tradicional con correo electrónico.
- Alternativas mediante Google, Apple y Facebook.
- Separación de términos obligatorios y promociones opcionales.
- Consulta integrada de los documentos de privacidad.
- Mensajes de error específicos.
- Validaciones de campos y contraseña.
- Mejor organización visual y legibilidad.

La encuesta obtuvo una satisfacción general de 4,42/5 y las entrevistas permitieron conocer opiniones sobre el prototipo.

Sin embargo, no realizamos una nueva medición estandarizada de las tres tareas con tiempos y errores independientes.

- **Encuestas:** 48 respuestas.
- **Entrevistas:** 3 participantes.
- **Éxito de las tres tareas por separado:** No se midió.
- **Tiempo por tarea:** No se midió.
- **Errores por tarea:** No se midió.
- **SUS:** No se midió.

Los resultados permiten justificar nuestras decisiones de diseño, pero no demostrar una reducción cuantitativa de tiempos o errores respecto a la línea base.

## Fuentes

- Ficha de lanzamiento del Progreso 2.
- Encuesta de usabilidad de Supercines (Google Forms, 48 respuestas).
- Funcionamiento de la solución - Progreso 2.
- Entrevistas a usuarios (3 participantes).
- Supercines - Caso de estudio HCI.
