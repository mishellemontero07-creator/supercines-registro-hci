# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista):  
  https://www.figma.com/make/BbPutHv9XRXgolchIdYyVF/Prototipo-de-Registro-Supercines?t=LsBugOxIowPOeTuO-1

- **Flujo principal** (en orden):  
  Ruta con Google: pantalla 1 → pantalla 2 → pantalla 4 → pantalla 5 → pantalla 9  
  Ruta con correo: pantalla 1 → pantalla 3 → pantalla 5 → pantalla 9  
  Pantallas de apoyo: pantalla 6, pantalla 7 y pantalla 8

## Pantallas

### Pantalla 1: Método de registro

![Método de registro](figma/01-metodo-registro.png)

- **Para qué sirve:** Permite al usuario elegir cómo quiere registrarse en Supercines.
- **Textos exactos** (títulos, botones, etiquetas, mensajes):
  - “Paso 1 de 3”
  - “Método”
  - “MÁS CERCA DEL CINE”
  - “Crear tu cuenta”
  - “Elige cómo quieres registrarte.”
  - “Más rápido”
  - “Continuar con Google”
  - “Continuar con Apple”
  - “Continuar con Facebook”
  - “Registrarme con correo electrónico”
  - “¿Ya tienes una cuenta? Iniciar sesión”
  - “Tus datos están protegidos y tú decides qué compartir.”
- **Qué pasa al tocar cada botón:**
  - “Continuar con Google” abre la pantalla 2.
  - “Continuar con Apple” y “Continuar con Facebook” representan métodos alternativos del prototipo.
  - “Registrarme con correo electrónico” lleva a la pantalla 3.
  - “Iniciar sesión” corresponde a una opción secundaria no desarrollada en este sprint.

### Pantalla 2: Elegir cuenta de Google

![Elegir cuenta de Google](figma/02-google-cuenta.png)

- **Para qué sirve:** Simula la selección de una cuenta de Google para agilizar el registro.
- **Textos exactos:**
  - “GOOGLE”
  - “Elige una cuenta”
  - “Usaremos estos datos solo para agilizar tu registro.”
  - “María Pérez”
  - “maria.perez@gmail.com”
  - “Usar otra cuenta”
  - “Continúa con otra cuenta de Google”
  - “Nunca publicaremos nada sin tu permiso.”
- **Qué pasa al tocar cada botón:**
  - Seleccionar “María Pérez” lleva a la pantalla 4.
  - “Usar otra cuenta” representa una alternativa dentro del flujo con Google.
  - El botón “X” cierra esta ventana y regresa a la pantalla 1.

### Pantalla 3: Crear cuenta con correo

![Crear cuenta con correo](figma/03-formulario-correo.png)

- **Para qué sirve:** Permite registrarse ingresando los datos manualmente.
- **Textos exactos:**
  - “Paso 2 de 3”
  - “Tus datos”
  - “Crear cuenta con correo”
  - “Completa los datos necesarios. El celular es opcional.”
  - “Nombre”
  - “Apellido”
  - “Correo electrónico”
  - “Número de celular”
  - “Opcional”
  - “Contraseña”
  - “Tu contraseña debe incluir:”
  - “Entre 8 y 20 caracteres”
  - “Al menos una letra”
  - “Al menos un número”
  - “Confirmar contraseña”
  - “Continuar”
  - “El botón se activará cuando completes correctamente los campos necesarios.”
- **Qué pasa al tocar cada botón:**
  - Flecha superior izquierda: regresa a la pantalla anterior.
  - Ícono del ojo: mostrar u ocultar contraseña.
  - “Continuar” lleva a la pantalla 5 cuando los campos requeridos son válidos.

### Pantalla 4: Confirma tus datos

![Confirma tus datos](figma/04-confirmar-datos.png)

- **Para qué sirve:** Permite revisar la información importada desde Google antes de continuar.
- **Textos exactos:**
  - “Paso 2 de 3”
  - “Tus datos”
  - “Datos importados de Google”
  - “Confirma tus datos”
  - “Revisa que todo esté correcto antes de continuar.”
  - “Nombre”
  - “Apellido”
  - “Correo electrónico”
  - “Número de celular”
  - “Opcional”
  - “Los datos importados están protegidos. Puedes administrar esta conexión desde tu cuenta.”
  - “Continuar”
- **Qué pasa al tocar cada botón:**
  - Flecha superior izquierda: regresa a la pantalla anterior.
  - “Continuar” lleva a la pantalla 5.

### Pantalla 5: Términos y preferencias

![Términos y preferencias](figma/05-terminos-preferencias.png)

- **Para qué sirve:** Permite aceptar las condiciones obligatorias y decidir si se desea recibir promociones.
- **Textos exactos:**
  - “Paso 3 de 3”
  - “Confirmación”
  - “Términos y preferencias”
  - “Revisa lo necesario para crear tu cuenta y elige tus preferencias.”
  - “NECESARIO PARA CREAR TU CUENTA”
  - “Acepto los Términos y Condiciones y la Política de Privacidad”
  - “Debes aceptar esta opción para crear tu cuenta.”
  - “Términos y Condiciones”
  - “Política de Privacidad”
  - “Toca cada enlace para revisar su contenido.”
  - “OPCIONAL”
  - “Quiero recibir promociones, descuentos, estrenos y novedades de Supercines.”
  - “No necesitas activar esta opción para crear tu cuenta. Puedes cambiarla después desde tu cuenta.”
  - “Crear cuenta”
- **Qué pasa al tocar cada botón:**
  - Flecha superior izquierda: regresa a la pantalla anterior.
  - Casilla de términos: activa o desactiva la aceptación obligatoria.
  - “Términos y Condiciones” abre la pantalla 7.
  - “Política de Privacidad” abre la pantalla 8.
  - Casilla de promociones: activa o desactiva la preferencia opcional.
  - “Crear cuenta” lleva a la pantalla 9 si la opción obligatoria está aceptada.
  - Si el usuario intenta continuar sin aceptar la opción obligatoria, aparece el estado de error de la pantalla 6.

### Pantalla 6: Error en términos y preferencias

![Error en términos y preferencias](figma/06-error-terminos.png)

- **Para qué sirve:** Muestra el error cuando el usuario intenta crear la cuenta sin aceptar los términos obligatorios.
- **Textos exactos:**
  - “Términos y preferencias”
  - “Acepto los Términos y Condiciones y la Política de Privacidad”
  - “Debes aceptar los Términos y Condiciones y la Política de Privacidad para crear tu cuenta.”
  - “Términos y Condiciones”
  - “Política de Privacidad”
  - “OPCIONAL”
  - “Quiero recibir promociones, descuentos, estrenos y novedades de Supercines.”
  - “No necesitas activar esta opción para crear tu cuenta. Puedes cambiarla después desde tu cuenta.”
  - “Crear cuenta”
- **Qué pasa al tocar cada botón:**
  - El usuario debe marcar la casilla obligatoria para poder continuar.
  - Los enlaces a “Términos y Condiciones” y “Política de Privacidad” siguen disponibles.
  - “Crear cuenta” vuelve a intentar completar el registro.

### Pantalla 7: Términos y Condiciones

![Términos y Condiciones](figma/07-terminos-condiciones.png)

- **Para qué sirve:** Permite consultar el contenido de los términos antes de aceptarlos.
- **Textos exactos:**
  - “INFORMACIÓN LEGAL”
  - “Términos y Condiciones”
  - “Uso de la cuenta”
  - “Debes proporcionar información correcta y mantener segura tu cuenta.”
  - “Compra y reserva de entradas”
  - “Las entradas están sujetas a disponibilidad.”
  - “Confirmación de compra”
  - “La compra se completa cuando recibes la confirmación correspondiente.”
  - “Pagos”
  - “Los pagos se procesan mediante los medios habilitados por Supercines.”
  - “Cambios y devoluciones”
  - “Se aplicarán las condiciones de Supercines para cambios, cancelaciones y devoluciones.”
  - “Uso adecuado”
  - “La cuenta debe utilizarse únicamente para fines legítimos.”
  - “Propiedad intelectual”
  - “Volver”
- **Qué pasa al tocar cada botón:**
  - Botón “Volver” regresa a la pantalla 5.
  - Botón “X” cierra la vista y regresa a la pantalla 5.

### Pantalla 8: Política de Privacidad

![Política de Privacidad](figma/08-politica-privacidad.png)

- **Para qué sirve:** Permite consultar cómo se recopilan y utilizan los datos del usuario.
- **Textos exactos:**
  - “Política de Privacidad”
  - “Información recopilada”
  - “Podemos recopilar tu nombre, apellido, correo electrónico, celular e información necesaria para administrar la cuenta.”
  - “¿Para qué utilizamos tus datos?”
  - “Crear y administrar tu cuenta.”
  - “Procesar compras y brindar soporte.”
  - “Mejorar la seguridad.”
  - “Ofrecer servicios relacionados con Supercines.”
  - “Comunicaciones comerciales”
  - “SON OPCIONALES”
  - “Puedes crear tu cuenta sin aceptar publicidad.”
  - “Protección de datos”
  - “Aplicamos medidas razonables para proteger tu información personal.”
  - “Tus derechos”
  - “Puedes solicitar acceso, actualización, rectificación, eliminación, oposición o revocación de tu consentimiento cuando corresponda.”
  - “Volver”
- **Qué pasa al tocar cada botón:**
  - Botón “Volver” regresa a la pantalla 5.
  - Botón “X” cierra la vista y regresa a la pantalla 5.

### Pantalla 9: Registro exitoso

![Registro exitoso](figma/09-registro-exitoso.png)

- **Para qué sirve:** Confirma que la cuenta fue creada correctamente.
- **Textos exactos:**
  - “Registro completado”
  - “¡Tu cuenta está lista!”
  - “Ya puedes comprar entradas, elegir tus asientos y disfrutar de Supercines.”
  - “Explorar películas”
  - “Ir a mi cuenta”
- **Qué pasa al tocar cada botón:**
  - “Explorar películas” representa la acción principal posterior al registro.
  - “Ir a mi cuenta” representa una acción secundaria para continuar dentro de la aplicación.

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Se añadieron métodos de registro con Google, Apple, Facebook y correo electrónico. | 30 de 48 participantes (62,5 %) prefirieron “Continuar con Google”. | Pantalla 1 |
| Se mejoró el flujo de registro con correo y se añadieron validaciones visibles. | En respuestas abiertas, varios participantes pidieron un proceso más claro y requisitos de contraseña visibles. n = 48. | Pantalla 3 |
| Se incorporó confirmación de datos para el flujo con Google. | La preferencia por métodos rápidos justificó reducir el esfuerzo manual y permitir revisar los datos antes de continuar. n = 48. | Pantalla 4 |
| Se separaron claramente las condiciones obligatorias y la publicidad opcional. | 43 de 48 participantes (89,6 %) entendieron que podían registrarse sin aceptar promociones; aún así hubo 5 respuestas de duda o error. | Pantalla 5 |
| Se mantuvo un mensaje de error claro y visible. | 27 de 48 participantes (56,3 %) supieron inmediatamente qué hacer después del error; 18 necesitaron revisar la pantalla y 3 no supieron cómo continuar. | Pantalla 6 |
| Se integró la consulta de Términos y Condiciones dentro del flujo. | En la línea base, Carlos confundió el enlace y pensó que descargaba un archivo. | Pantalla 7 |
| Se integró la consulta de Política de Privacidad dentro del flujo. | Los usuarios necesitaban revisar la información sin salir del proceso de registro. n = 48. | Pantalla 8 |
| Se añadió una confirmación final de cuenta creada. | La propuesta buscó cerrar el flujo con una señal clara de éxito y reducir incertidumbre después del registro. | Pantalla 9 |