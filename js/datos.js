/* Guardar y leer datos en el navegador (localStorage), sin servidor.
   Uso:
     Datos.guardar('reservas', lista);
     const lista = Datos.leer('reservas', []);   // [] si todavía no hay nada
     Datos.borrar('reservas');
   PREFIJO separa los datos de Supercines de los de otras apps del mismo navegador. */
const Datos = (function () {
  const PREFIJO = 'supercines:';

  function leer(clave, porDefecto) {
    try {
      const texto = localStorage.getItem(PREFIJO + clave);
      return texto === null ? porDefecto : JSON.parse(texto);
    } catch (error) {
      // Si el dato guardado está dañado, se usa el valor por defecto.
      return porDefecto;
    }
  }

  function guardar(clave, valor) {
    localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  }

  function borrar(clave) {
    localStorage.removeItem(PREFIJO + clave);
  }

  return { leer, guardar, borrar };
})();
