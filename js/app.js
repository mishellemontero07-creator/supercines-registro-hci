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
  const botonCrear = document.getElementById('crear-cuenta');

  botonVisibilidad.addEventListener('click', function () {
    const mostrarContrasena = entradaContrasena.type === 'password';
    // Cambiar el tipo del campo conserva el valor ingresado.
    entradaContrasena.type = mostrarContrasena ? 'text' : 'password';
    botonVisibilidad.setAttribute('aria-label', mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña');
    botonVisibilidad.setAttribute('aria-pressed', String(mostrarContrasena));
  });

  function formularioValido() {
    const datos = new FormData(formulario);
    const nombre = String(datos.get('nombre')).trim();
    const apellido = String(datos.get('apellido')).trim();
    const correo = formulario.elements.correo;
    const contrasena = formulario.elements.contrasena.value;
    const confirmacion = formulario.elements.confirmacion.value;
    const tieneLetra = /\p{L}/u.test(contrasena);
    const tieneNumero = /\d/.test(contrasena);

    return nombre.length > 0 &&
      apellido.length > 0 &&
      correo.validity.valid &&
      contrasena.length >= 8 &&
      contrasena.length <= 20 &&
      tieneLetra &&
      tieneNumero &&
      contrasena === confirmacion;
  }

  formulario.addEventListener('input', function () {
    botonContinuar.disabled = !formularioValido();
  });

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    if (formularioValido()) irA('terminos-preferencias');
  });

  casillaTerminos.addEventListener('change', function () {
    botonCrear.disabled = !casillaTerminos.checked;
  });

  botonCrear.addEventListener('click', function () {
    if (!casillaTerminos.checked) return;

    const datos = new FormData(formulario);
    // Solo se conserva la información necesaria; la contraseña nunca se guarda.
    Datos.guardar('registro', {
      nombre: String(datos.get('nombre')).trim(),
      apellido: String(datos.get('apellido')).trim(),
      correo: String(datos.get('correo')).trim(),
      celular: String(datos.get('celular')).trim(),
      aceptaTerminos: true
    });
    irA('registro-exitoso');
  });
});
