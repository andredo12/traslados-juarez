// ===== DATOS DEL NEGOCIO: esto es lo único que hay que cambiar =====
const NEGOCIO = {
  nombre: 'Traslados El Paso–Juárez', // provisional
  telefono: '13033853487',            // con código de país, solo números
  telefonoVisible: '(303) 385-3487',
  horario: '',                        // ej. 'Lunes a sábado, 9 a 6'. Vacío = no se muestra
  tiempo: ''                          // respuesta a "¿Cuánto tarda?". Vacío = deja la respuesta general
};
// ===================================================================

const todos = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
const enlaceWa = (texto) => `https://wa.me/${NEGOCIO.telefono}?text=${encodeURIComponent(texto)}`;

todos('[data-negocio]', (el) => { el.textContent = NEGOCIO.nombre; });
todos('[data-numero]', (el) => { el.textContent = NEGOCIO.telefonoVisible; });
todos('[data-horario]', (el) => { el.textContent = NEGOCIO.horario; });
todos('[data-tel]', (el) => { el.href = `tel:+${NEGOCIO.telefono}`; });
todos('[data-wa]', (el) => { el.href = enlaceWa('Hola, quiero cotizar un traslado o un cruce.'); });
todos('[data-wa-placas]', (el) => { el.href = enlaceWa('Hola, quiero preguntar por el trámite de placas.'); });
if (NEGOCIO.tiempo) todos('[data-tiempo]', (el) => { el.textContent = NEGOCIO.tiempo; });

const formulario = document.getElementById('formulario');
const salida = document.getElementById('mensaje');

function armarMensaje() {
  const d = new FormData(formulario);
  const lineas = ['Hola, quiero cotizar.', `Servicio: ${d.get('servicio')}`];
  for (const [campo, titulo] of [['auto', 'Auto'], ['anio', 'Año'], ['origen', 'Sale de'], ['destino', 'Va a']]) {
    const valor = d.get(campo).trim();
    if (valor) lineas.push(`${titulo}: ${valor}`);
  }
  return lineas.join('\n');
}
const actualizar = () => { salida.textContent = armarMensaje(); };

formulario.addEventListener('input', actualizar);
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  window.open(enlaceWa(armarMensaje()), '_blank', 'noopener');
});
actualizar();
