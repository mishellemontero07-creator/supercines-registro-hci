/* Navegación entre pantallas del registro. */

function pantallas() {
  return Array.from(document.querySelectorAll('section[data-pantalla]'));
}

// Lee el nombre de la pantalla desde la URL (#/nombre).
function pantallaDeLaUrl() {
  const nombre = location.hash.replace(/^#\/?/, '');
  const existe = pantallas().some(function (s) { return s.dataset.pantalla === nombre; });
  return existe ? nombre : pantallas()[0].dataset.pantalla;
}

// Muestra una pantalla y oculta las demás. Lleva el foco al título para lectores de pantalla.
function mostrar(nombre) {
  pantallas().forEach(function (s) {
    s.classList.toggle('activa', s.dataset.pantalla === nombre);
  });
  const titulo = document.querySelector('section[data-pantalla="' + nombre + '"] h2');
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus();
  }
  window.scrollTo(0, 0);
  document.body.scrollTop = 0; // en la vista solo celular, el que se desplaza es el marco (body)
}

function irA(nombre) {
  location.hash = '#/' + nombre;
}

window.addEventListener('hashchange', function () { mostrar(pantallaDeLaUrl()); });
document.addEventListener('DOMContentLoaded', function () { mostrar(pantallaDeLaUrl()); });

document.addEventListener('DOMContentLoaded', function () {
  const formulario = document.getElementById('formulario-registro');
  const botonContinuar = document.getElementById('continuar-formulario');
  const entradaContrasena = document.getElementById('contrasena');
  const botonVisibilidad = document.getElementById('visibilidad-contrasena');
  const casillaTerminos = document.getElementById('aceptar-terminos');
  const casillaPromociones = document.getElementById('recibir-promociones');
  const tarjetaNecesaria = document.querySelector('.tarjeta.necesario');
  const mensajeErrorTerminos = document.getElementById('error-terminos');
  const botonCrear = document.getElementById('crear-cuenta');
  const nombresCampos = ['nombre', 'apellido', 'correo', 'contrasena', 'confirmacion'];
  const camposTocados = new Set();

  botonVisibilidad.addEventListener('click', function () {
    const mostrarContrasena = entradaContrasena.type === 'password';
    // Cambiar el tipo del campo conserva el valor ingresado.
    entradaContrasena.type = mostrarContrasena ? 'text' : 'password';
    botonVisibilidad.setAttribute('aria-label', mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña');
    botonVisibilidad.setAttribute('aria-pressed', String(mostrarContrasena));
  });

  function mensajeDeError(nombre) {
    const campo = formulario.elements[nombre];
    const valor = campo.value;

    if (nombre === 'nombre' && !valor.trim()) return 'Ingresa tu nombre.';
    if (nombre === 'apellido' && !valor.trim()) return 'Ingresa tu apellido.';
    if (nombre === 'correo') {
      if (!valor.trim()) return 'Ingresa tu correo electrónico.';
      if (!campo.validity.valid) return 'Ingresa un correo electrónico válido.';
    }
    if (nombre === 'contrasena') {
      if (!valor) return 'Ingresa una contraseña.';
      const errores = [];
      if (valor.length < 8 || valor.length > 20) errores.push('Usa entre 8 y 20 caracteres.');
      if (!/\p{L}/u.test(valor)) errores.push('Incluye al menos una letra.');
      if (!/\d/.test(valor)) errores.push('Incluye al menos un número.');
      return errores.join(' ');
    }
    if (nombre === 'confirmacion') {
      if (!valor) return 'Confirma tu contraseña.';
      if (valor !== entradaContrasena.value) return 'Las contraseñas no coinciden.';
    }
    return '';
  }

  function formularioValido() {
    return nombresCampos.every(function (nombre) {
      return mensajeDeError(nombre) === '';
    });
  }

  function actualizarFormulario() {
    nombresCampos.forEach(function (nombre) {
      const campo = formulario.elements[nombre];
      const mensaje = document.getElementById('error-' + nombre);
      const textoError = mensajeDeError(nombre);
      const mostrarError = camposTocados.has(nombre) && textoError !== '';

      campo.setAttribute('aria-invalid', String(mostrarError));
      mensaje.textContent = mostrarError ? textoError : '';
      mensaje.hidden = !mostrarError;
    });
    botonContinuar.disabled = !formularioValido();
  }

  formulario.addEventListener('input', function (evento) {
    if (nombresCampos.includes(evento.target.name)) camposTocados.add(evento.target.name);
    actualizarFormulario();
  });

  formulario.addEventListener('focusout', function (evento) {
    if (nombresCampos.includes(evento.target.name)) {
      camposTocados.add(evento.target.name);
      actualizarFormulario();
    }
  });

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    nombresCampos.forEach(function (nombre) { camposTocados.add(nombre); });
    actualizarFormulario();
    if (!formularioValido()) {
      const primerCampoInvalido = nombresCampos.find(function (nombre) {
        return mensajeDeError(nombre) !== '';
      });
      if (primerCampoInvalido) formulario.elements[primerCampoInvalido].focus();
      return;
    }
    irA('terminos-preferencias');
  });

  function limpiarErrorTerminos() {
    tarjetaNecesaria.classList.remove('invalida');
    mensajeErrorTerminos.hidden = true;
    casillaTerminos.setAttribute('aria-invalid', 'false');
  }

  casillaTerminos.addEventListener('change', function () {
    if (casillaTerminos.checked) limpiarErrorTerminos();
  });

  botonCrear.addEventListener('click', function () {
    if (!casillaTerminos.checked) {
      tarjetaNecesaria.classList.add('invalida');
      mensajeErrorTerminos.hidden = false;
      casillaTerminos.setAttribute('aria-invalid', 'true');
      casillaTerminos.focus();
      return;
    }

    const datos = new FormData(formulario);
    // Solo se conserva la información necesaria; la contraseña nunca se guarda.
    Datos.guardar('registro', {
      nombre: String(datos.get('nombre')).trim(),
      apellido: String(datos.get('apellido')).trim(),
      correo: String(datos.get('correo')).trim(),
      celular: String(datos.get('celular')).trim(),
      aceptaTerminos: true,
      recibirPromociones: casillaPromociones.checked
    });
    irA('registro-exitoso');
  });

  actualizarFormulario();
});
