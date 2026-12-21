
# 01. Persona y hallazgos del Progreso 1

## Persona

| Campo | Contenido |
|---|---|
| Nombre y edad | Valentina López, 21 años. |
| Ocupación y contexto | Estudiante universitaria que quiere registrarse en Supercines desde su celular antes de ir al cine. |
| Objetivo con la interfaz | Crear su cuenta de forma rápida y sencilla, entendiendo qué condiciones son obligatorias y cuáles son opcionales. |
| Frustraciones | Encontrar mensajes de error confusos, no saber qué debe corregir y sentir que tiene que aceptar publicidad para registrarse. |
| Dispositivo y habilidades | Utiliza su celular para consultar películas y realizar actividades cotidianas. Se considera que tiene conocimientos básicos de aplicaciones móviles, pero necesita instrucciones claras durante el registro. |
| De dónde sale | Proto-persona creada por el equipo durante el Progreso 1, a partir del análisis inicial del público objetivo y los problemas encontrados en Supercines. Es un perfil ficticio por validar, no una participante real de las encuestas o entrevistas. |

## Escenario

Valentina es una estudiante universitaria de 21 años que quiere crear una cuenta en Supercines desde su celular antes de ir al cine. Ingresa sus datos personales y llega a la sección de términos y condiciones, donde necesita identificar qué debe aceptar obligatoriamente y qué opciones son voluntarias. No quiere recibir publicidad, pero espera poder registrarse de todas formas. Si comete un error, necesita que la aplicación le explique qué ocurrió y cómo solucionarlo. Su objetivo es completar el registro sin complicaciones y recibir una confirmación de que su cuenta fue creada.

## Hallazgos de la evaluación heurística (Nielsen)

| # | Heurística | Problema observado (pantalla y elemento) | Gravedad (0 a 4) |
|---|---|---|---|
| 1 | 9. Ayudar a reconocer y recuperarse de errores | En la pantalla de registro aparece el error técnico "IsTermsAndPrivacy", que no explica qué debe corregir el usuario. | 4 |
| 2 | 3. Control y libertad del usuario | En la sección de consentimiento, no aceptar las comunicaciones comerciales bloquea el registro, aunque la publicidad debería ser opcional. | 4 |
| 3 | 8. Diseño estético y minimalista | El texto de privacidad es demasiado extenso y dificulta encontrar las casillas que el usuario necesita revisar. | 2 |
| 4 | 5. Prevención de errores | En el formulario de registro, los requisitos de la contraseña no son suficientemente claros, lo que puede provocar errores al ingresarla. | 2 |

Los problemas 1 y 2 tienen gravedad alta porque dificultan completar el registro. Los problemas 3 y 4 tienen gravedad media porque afectan la comprensión de la información y aumentan la posibilidad de cometer errores.

Estos hallazgos corresponden a la revisión realizada por el equipo durante el Progreso 1.

## Patrones de Tidwell que usamos o propusimos

### 1. Interactions Are Conversations

Se aplica en los mensajes de error del formulario. En lugar de mostrar un código técnico como "IsTermsAndPrivacy", proponemos explicar claramente qué ocurrió y qué debe corregir el usuario para continuar.

### 2. Deferred Choices

Se aplica en la sección de promociones. El usuario puede decidir si desea recibir publicidad, pero esta elección no es obligatoria para crear su cuenta. Así evitamos que una decisión secundaria interrumpa el registro.

### 3. Safe Exploration

Se aplica al permitir que el usuario revise las condiciones, regrese a pasos anteriores y corrija sus datos sin perder el progreso. Esto ayuda a que pueda continuar sin temor a equivocarse.

### 4. Satisficing

Se aplica al organizar las condiciones obligatorias y las promociones opcionales en secciones claras, con etiquetas cortas y fáciles de entender. Así el usuario puede identificar rápidamente qué necesita hacer.

### 5. Instant Gratification

Se aplica al simplificar el proceso de registro y evitar pasos innecesarios. El objetivo es que el usuario pueda crear su cuenta rápidamente y recibir una confirmación cuando termine.
