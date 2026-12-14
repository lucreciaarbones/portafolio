/* ===== FILTRO DE PROYECTOS ===== */
const botones = document.querySelectorAll('.filtros button');
const proyectos = document.querySelectorAll('.proyecto');

botones.forEach(function (boton) {
  boton.addEventListener('click', function () {
    const filtro = boton.dataset.filtro;

    botones.forEach(function (b) { b.classList.remove('activo'); });
    boton.classList.add('activo');

    proyectos.forEach(function (p) {
      p.hidden = !(filtro === 'todos' || p.dataset.categoria === filtro);
    });
  });
});

/* ===== FORMULARIO DE CONTACTO =====
   Por ahora solo muestra un aviso en pantalla. Para que el mensaje te llegue
   por mail, conectalo a un servicio como Formspree, Netlify Forms o EmailJS. */
const formulario = document.getElementById('formulario');
const estado = document.getElementById('mensaje-estado');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  estado.textContent = 'Mensaje recibido. (Falta conectar el envío real.)';
  formulario.reset();
});