// Lista de páginas donde se aplicará el tema automáticamente
const paginas = ["index.html", "productos.html", "carrito.html", "formulario.html", "pago.html"];

// Función para aplicar el tema guardado
function aplicarTema() {
  const temaGuardado = localStorage.getItem('tema');
  if (temaGuardado === 'oscuro') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

// Verificar si la página actual está en la lista
const paginaActual = window.location.pathname.split("/").pop(); // obtiene solo el nombre del archivo
if (paginas.includes(paginaActual)) {
  document.addEventListener('DOMContentLoaded', aplicarTema);
}

// Solo en index.html habrá botón para cambiar tema
if (paginaActual === "index.html") {
  document.addEventListener('DOMContentLoaded', () => {
    const btnTema = document.getElementById('btnTema');
    if (!btnTema) return;

    // Cambiar tema al hacer clic
    btnTema.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const modoOscuro = document.body.classList.contains('dark-mode');

      // Guardar preferencia
      localStorage.setItem('tema', modoOscuro ? 'oscuro' : 'claro');

      // Cambiar icono del botón
      btnTema.innerHTML = modoOscuro ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
    });
  });
}


