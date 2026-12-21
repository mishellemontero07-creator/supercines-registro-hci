
---
version: alpha
name: Supercines
description: "Interfaz de registro clara, moderna y sencilla, diseñada para que los usuarios creen su cuenta sin confusiones ni pasos innecesarios."
colors:
  primary: "#123B78"
  on-primary: "#FFFFFF"
  surface: "#FFFFFF"
  surface-alt: "#F8F9FD"
  on-surface: "#102A4C"
  on-surface-muted: "#687586"
  line: "#DCE3ED"
  success: "#16845C"
  error: "#C83F42"
  focus: "#2458B6"
  frame: "#243B60"
  backdrop: "#E9EEF6"
typography:
  title:
    fontFamily: Arial
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Arial
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Arial
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 8px
  md: 12px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual del prototipo de registro de Supercines.

Este documento define las características visuales que debe respetar la aplicación desarrollada durante el Sprint 1.

El diseño de referencia se encuentra en `docs/03-figma.md` y las capturas están guardadas en `docs/figma/`.

Los colores y tamaños indicados son aproximaciones tomadas de las capturas de Figma. Si se obtienen los valores exactos desde Figma, estos tendrán prioridad.

## Overview

Supercines es un prototipo móvil que busca mejorar el proceso de registro de usuarios.

La interfaz debe sentirse clara, sencilla, moderna y segura. Queremos que las personas puedan crear una cuenta sin confundirse con los términos obligatorios, las promociones opcionales o los mensajes de error.

Nuestro diseño está dirigido principalmente a personas que desean registrarse por primera vez desde su celular, como Valentina López, nuestra proto-persona de 21 años.

La aplicación debe mantener una apariencia similar al Figma mejorado del Progreso 2, respetando sus colores, botones, distribución, textos y navegación.

El objetivo principal es completar el registro con correo electrónico, consultar los documentos legales, aceptar las condiciones necesarias y finalizar sin tener que aceptar publicidad.

## Colors

La aplicación utiliza una combinación de azul oscuro, blanco, amarillo y tonos grises claros, siguiendo la identidad visual del prototipo de Supercines.

- **Primary (#123B78):** Azul principal utilizado en botones importantes, encabezados y elementos destacados.
- **On-primary (#FFFFFF):** Blanco utilizado para textos sobre botones azules.
- **Surface (#FFFFFF):** Fondo de formularios, tarjetas y ventanas.
- **Surface-alt (#F8F9FD):** Fondo secundario para secciones informativas.
- **On-surface (#102A4C):** Azul oscuro para títulos y textos principales.
- **On-surface-muted (#687586):** Gris azulado para instrucciones y descripciones.
- **Line (#DCE3ED):** Bordes de campos, separadores y tarjetas.
- **Success (#16845C):** Verde para indicar validaciones correctas y registro exitoso.
- **Error (#C83F42):** Rojo para mensajes de error y campos que requieren corrección.
- **Focus (#2458B6):** Azul para resaltar el campo seleccionado.
- **Frame (#243B60):** Color del marco de celular cuando se visualiza desde una computadora.
- **Backdrop (#E9EEF6):** Fondo exterior del prototipo.

El amarillo de Supercines, aproximadamente #F4C900, se utiliza en la barra de progreso, detalles de marca y elementos pequeños de énfasis.

El botón principal debe utilizar el azul de la marca con texto blanco.

Los mensajes de error deben utilizar rojo acompañado de una explicación escrita.

Se debe mantener un contraste mínimo de 4.5:1 para los textos normales, comprobándolo con WebAIM.

## Typography

Como no hemos confirmado la familia tipográfica exacta del Figma, utilizaremos Arial como alternativa inicial.

- **Títulos principales:** Arial, 26 px, negrita.
- **Texto general:** Arial, 16 px, regular.
- **Etiquetas de campos:** Arial, 16 px, negrita.
- **Botones:** Arial, 16 px, negrita.
- **Mensajes de error:** Arial, 16 px, con indicaciones comprensibles.

Los títulos deben destacar claramente sobre las descripciones.

Los campos deben tener etiquetas visibles y los textos deben mantenerse organizados sin superposiciones.

Se debe evitar utilizar letras demasiado pequeñas, especialmente en términos, instrucciones y mensajes importantes.

## Layout

Celular primero (390 px de ancho), una columna.

**Vista:** `celular`

El prototipo de Figma está diseñado principalmente para teléfonos móviles.

En un celular, la aplicación debe ocupar el ancho disponible y permitir desplazamiento vertical cuando sea necesario.

En una computadora, debe aparecer centrada dentro de un marco de celular de aproximadamente 390 x 844 px.

Esta vista se activa mediante `data-vista="celular"` en la etiqueta `<html>` de `index.html`.

### Distribución general

- Logotipo de Supercines centrado en la parte superior.
- Flecha para regresar cuando corresponda.
- Indicador de pasos del registro.
- Barra de progreso amarilla.
- Título principal claramente visible.
- Descripción corta debajo del título.
- Campos y tarjetas organizados verticalmente.
- Botón principal destacado en la parte inferior.

El contenido debe mantener espacios suficientes para facilitar la lectura y el uso táctil.

## Components

### 1. Encabezado

Debe incluir el logotipo de Supercines, una flecha para regresar y el indicador del paso actual.

La barra de progreso utiliza el color amarillo y avanza según el paso del registro.

### 2. Botones principales

- Fondo azul oscuro.
- Texto blanco en negrita.
- Bordes redondeados.
- Altura aproximada de 48 px.
- Estado normal: azul oscuro.
- Estado presionado: azul ligeramente más oscuro.
- Estado desactivado: gris claro.
- Estado de foco: contorno visible.

Solo debe existir un botón principal destacado por pantalla.

### 3. Campos de registro

Los campos deben tener fondo blanco, bordes suaves y etiquetas visibles.

El formulario con correo contiene:

- Nombre.
- Apellido.
- Correo electrónico.
- Número de celular (opcional).
- Contraseña.
- Confirmar contraseña.

La contraseña debe incluir entre 8 y 20 caracteres, al menos una letra y al menos un número.

Debe existir un ícono que permita mostrar u ocultar la contraseña.

Si los datos obligatorios están incompletos o son inválidos, el botón Continuar permanece desactivado o la aplicación muestra claramente el error, sin avanzar.

### 4. Tarjetas de términos y preferencias

Deben existir dos secciones visualmente diferenciadas:

**Necesario para crear tu cuenta**

Contiene la aceptación obligatoria de Términos y Condiciones y Política de Privacidad.

Debe permitir consultar ambos documentos mediante enlaces.

**Opcional**

Contiene la casilla para recibir promociones, descuentos, estrenos y novedades de Supercines.

El usuario debe poder crear su cuenta sin marcar esta casilla.

Las tarjetas tendrán fondo blanco, bordes redondeados y espacio suficiente entre elementos.

### 5. Ventanas de información legal

Los Términos y Condiciones y la Política de Privacidad aparecen en ventanas superpuestas, similares a las del Figma.

Cada ventana debe incluir:

- Título visible.
- Botón para cerrar.
- Contenido organizado en secciones.
- Desplazamiento vertical.
- Botón Volver.

Al cerrar una ventana, el usuario regresa a términos y preferencias sin perder sus datos ni selecciones.

### 6. Mensajes de error

Los mensajes deben explicar exactamente qué necesita corregir el usuario.

Cuando intenta crear su cuenta sin aceptar los términos obligatorios, debe mostrarse:

"Debes aceptar los Términos y Condiciones y la Política de Privacidad para crear tu cuenta."

La sección afectada debe resaltarse en rojo, manteniendo visibles el mensaje y la opción que necesita corregirse.

Nunca se debe mostrar el error técnico "IsTermsAndPrivacy".

### 7. Pantalla de registro exitoso

Debe mantener la apariencia del Figma.

Incluye:

- Logotipo de Supercines.
- Ilustración o ícono de confirmación.
- Mensaje "Registro completado".
- Título "¡Tu cuenta está lista!".
- Texto explicativo.
- Botón "Explorar películas".
- Botón "Ir a mi cuenta".

La pantalla representa una cuenta creada mediante simulación, no mediante los servidores reales de Supercines.

### 8. Accesibilidad cognitiva

La aplicación debe ofrecer instrucciones cortas, pasos fáciles de identificar y mensajes comprensibles.

Debe permitir aumentar el tamaño del texto o activar un ajuste de lectura fácil sin perder información ni funcionalidad.

El ajuste debe ser accesible sin interrumpir el registro.

Las áreas táctiles deben medir al menos 44 px.

Los errores deben comunicarse mediante texto y no únicamente mediante colores.

## Do's and Don'ts

### Sí

- Mantener los colores y la identidad visual de Supercines.
- Respetar las pantallas documentadas en `03-figma.md`.
- Utilizar un botón principal por pantalla.
- Mantener objetivos táctiles de 44 px o más.
- Utilizar texto de al menos 16 px en los elementos principales.
- Mostrar requisitos de contraseña claros.
- Separar las condiciones obligatorias de las promociones opcionales.
- Permitir registrarse sin aceptar publicidad.
- Conservar los datos al regresar o consultar documentos.
- Mostrar mensajes de error específicos y comprensibles.
- Incorporar ajustes de accesibilidad cognitiva.

### No

- Cambiar los colores o la distribución sin justificación.
- Comunicar información únicamente mediante colores.
- Mostrar mensajes técnicos como "IsTermsAndPrivacy".
- Obligar al usuario a aceptar promociones.
- Eliminar los datos cuando regresa a una pantalla anterior.
- Agregar pasos innecesarios al registro.
- Modificar los textos principales del Figma sin justificación.
- Crear una autenticación real con Google, Apple o Facebook en el Sprint 1.
- Conectar el prototipo con sistemas reales de Supercines.
