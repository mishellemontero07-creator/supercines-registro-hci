

# 00. El proyecto

## Nombre de la aplicación

Supercines

## El problema

Durante el registro en la aplicación móvil de Supercines, los usuarios deben ingresar sus datos personales y aceptar las condiciones necesarias para crear una cuenta. En el Progreso 1 identificamos que, al intentar registrarse sin aceptar las comunicaciones comerciales, aparecía el error técnico "IsTermsAndPrivacy", que no explicaba qué debía corregirse. Esto generaba una brecha de ejecución, porque el usuario no sabía cómo continuar sin aceptar publicidad, y una brecha de evaluación, porque no comprendía el mensaje mostrado.

## La interfaz original

- **Qué es:** Aplicación móvil de Supercines para Android, específicamente su pantalla de registro de usuarios.
- **Tarea principal que evaluamos:** Crear una cuenta en Supercines, completando los datos personales, revisando los Términos y Condiciones y la Política de Privacidad, eligiendo si se desean recibir promociones y finalizando el registro.
- **Captura:** Pantalla original del registro de Supercines, utilizada durante el Progreso 1.

![Interfaz original](figma/original.png)

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

### Funcionamiento esperado en Supercines

El usuario debe poder completar el registro con correo electrónico, ingresar y validar sus datos, mostrar u ocultar su contraseña y consultar los Términos y Condiciones y la Política de Privacidad sin perder la información ingresada.

Las condiciones obligatorias deben estar separadas de las promociones opcionales. Si existe algún error, la aplicación debe mostrar un mensaje claro para corregirlo. Cuando los datos sean válidos, debe permitir finalizar el registro y mostrar una confirmación de éxito.

El proceso será simulado mediante almacenamiento local del navegador, sin crear cuentas reales en los sistemas de Supercines.

## Fuera de alcance

Para este Sprint 1 no se desarrollarán las siguientes funciones:

- Registro real mediante Google, Apple o Facebook.
- Inicio de sesión o autenticación con servidores reales.
- Envío de correos electrónicos de confirmación.
- Compra de entradas, selección de asientos o pagos.
- Conexión con bases de datos o servicios internos de Supercines.
- Modificación de preferencias publicitarias desde una cuenta ya creada.
- Desarrollo de las funcionalidades planificadas para los sprints 2, 3 y 4.

Estas funciones quedan fuera de la primera versión funcional, ya que el objetivo es demostrar y validar el proceso principal de registro.
