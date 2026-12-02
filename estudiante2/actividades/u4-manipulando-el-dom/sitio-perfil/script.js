// 1. Consultar y cambiar contenido del DOM.
const descripcion = document.getElementById('descripcion');
const cambiarTexto = document.getElementById('cambiarTexto');
if (cambiarTexto && descripcion) {
  cambiarTexto.addEventListener('click', function () {
    descripcion.textContent = 'Soy estudiante de Ingeniería Informática y busco seguir aprendiendo sobre programación, redes y nuevas tecnologías. Me caracterizo por mi creatividad, puntualidad y dedicación.';
  });
}

// 2. Modificar estilos CSS directamente desde JavaScript.
const titulo = document.querySelector('.page-title');
if (titulo) {
  titulo.addEventListener('mouseenter', function () { titulo.style.color = '#11a9c5'; });
  titulo.addEventListener('mouseleave', function () { titulo.style.color = ''; });
}


document.addEventListener('keydown', function (evento) {
  if (evento.key === 'h' || evento.key === 'H') {
    document.body.classList.toggle('resaltado');
  }
});


const foto = document.querySelector('.profile-photo');
if (foto) {
  const rutaActual = foto.getAttribute('src');
  foto.setAttribute('title', 'Fotografía de Jorge Sebastián Villarroel Guzmán');
  foto.setAttribute('alt', 'Foto personal de Jorge Sebastián');
  console.log('Ruta de la fotografía:', rutaActual);
}


const boton = document.getElementById('cambiarTexto');
if (boton) {
  boton.addEventListener('click', () => console.log('Se hizo clic en cambiar presentación.'));
}


const botonAgregar = document.getElementById('agregarProyecto');
const campoProyecto = document.getElementById('nuevoProyecto');
const lista = document.getElementById('listaProyectos');
if (botonAgregar && campoProyecto && lista) {
  botonAgregar.addEventListener('click', function () {
    const nombre = campoProyecto.value.trim();
    if (nombre === '') {
      alert('Escribe el nombre del proyecto.');
      return;
    }
    const elemento = document.createElement('li');
    const texto = document.createElement('span');
    texto.textContent = nombre;
    const eliminar = document.createElement('button');
    eliminar.textContent = 'Eliminar';
    eliminar.setAttribute('type', 'button');
    eliminar.addEventListener('click', function () { elemento.remove(); });
    elemento.appendChild(texto);
    elemento.appendChild(eliminar);
    lista.appendChild(elemento);
    campoProyecto.value = '';
  });
}
