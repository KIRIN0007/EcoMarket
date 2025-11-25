// BUSCADOR MEJORADO PARA PRODUCTOS DEL HTML
// Detecta escritura en el buscador automáticamente
document.getElementById("buscador").addEventListener("input", buscarProducto);

function buscarProducto() {
  let texto = document.getElementById("buscador").value.toLowerCase();
  let productos = document.querySelectorAll(".cardProducto");

  productos.forEach(producto => {
    let nombre = producto.querySelector("h5").textContent.toLowerCase();
    if (nombre.includes(texto)) {
      producto.style.display = "block"; // Mostrar
    } else {
      producto.style.display = "none";  // Ocultar
    }
  });
}



// MODAL DETALLE
function verDetalle(nombre, precio, img, descripcion) {
  document.getElementById("modalImg").src = "img/" + img;
  document.getElementById("modalNombre").innerText = nombre;
  document.getElementById("modalDescripcion").innerText = descripcion;
  document.getElementById("modalPrecio").innerText = "S/ " + precio.toFixed(2);

  let modal = new bootstrap.Modal(document.getElementById('modalDetalle'));
  modal.show();
}


// CAMBIAR COLOR DEL CORAZÓN AL HACER CLICK
const heartIcon = document.getElementById("icon-heart");
let liked = false;

heartIcon.addEventListener("click", () => {
  liked = !liked;
  heartIcon.style.color = liked ? "red" : "black";
});


// ENLACE A FORMULARIO
const btnLogin = document.getElementById("btn-login");
btnLogin.addEventListener("click", () => {
  window.location.href = "formulario.html";
});


// ENLACE A CARRITO
const btnCarrito = document.getElementById("btn-carrito");
btnCarrito.addEventListener("click", () => {
  window.location.href = "carrito.html";
});


// TODOS LOS PRODUCTOS
const productos = {
  frutas: [],
  verduras: [],
  cereales: [],
  envasados: [],
  otros: []
};


// Renderizado de productos en las categorías
for (const categoria in productos) {
  const contenedor = document.getElementById(categoria);
  productos[categoria].forEach(p => {
    const card = document.createElement("div");
    card.classList.add("col-md-4","cardProducto");
    card.innerHTML = `
      <div class="card">
        <img src="img/${p.img}" class="card-img-top">
        <div class="card-body text-center">
          <h5>${p.nombre}</h5>
          <p>S/ ${p.precio.toFixed(2)}</p>
          <button class="btn btn-primary" onclick="verDetalle('${p.nombre}',${p.precio},'${p.img}','${p.desc}')">Ver detalles</button>
        </div>
      </div>
    `;
    contenedor.appendChild(card);
  });
}


// Modal
let productoActual = {};

function verDetalle(nombre, precio, img, desc) {
  productoActual = {nombre, precio, img};
  document.getElementById("modalImg").src = "productos/" + img;
  document.getElementById("modalNombre").innerText = nombre;
  document.getElementById("modalDescripcion").innerText = desc;
  document.getElementById("modalPrecio").innerText = "S/ " + precio.toFixed(2);
  document.getElementById("mensajeAgregado").innerText = "";

  const modal = new bootstrap.Modal(document.getElementById('modalDetalle'));
  modal.show();
}


// Botón agregar del modal
document.getElementById("btnAgregarModal").addEventListener("click", () => {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.push(productoActual);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  document.getElementById("mensajeAgregado").innerText = `${productoActual.nombre} agregado al carrito 🛒`;
});


// Funciones para mostrar categorías
function mostrarCategoria(cat) {
  document.querySelectorAll(".categoria").forEach(c => c.style.display = "none");
  document.getElementById(cat).style.display = "flex";
}

function mostrarTodo() {
  document.querySelectorAll(".categoria").forEach(c => c.style.display = "flex");
  window.scrollTo({top:0,behavior:"smooth"});
}


// Cargar carrito desde localStorage
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarCarrito() {
  const contenedor = document.getElementById("carritoItems");
  contenedor.innerHTML = "";
  let total = 0;

  carrito.forEach((producto, index) => {
    total += producto.precio;

    contenedor.innerHTML += `
      <div class="card mb-3 p-2 shadow-sm d-flex flex-row align-items-center">
        <img src="img/${producto.img}" class="me-3" style="width:80px; height:80px; object-fit:cover;">
        <div class="flex-grow-1">
          <h5>${producto.nombre}</h5>
          <p>S/ ${producto.precio.toFixed(2)}</p>
        </div>
        <button class="btn btn-outline-danger btn-sm" onclick="eliminarProducto(${index})">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `;
  });

  document.getElementById("totalCarrito").innerText = total.toFixed(2);
}

function eliminarProducto(index) {
  carrito.splice(index,1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

document.getElementById("vaciarCarrito").addEventListener("click", () => {
  carrito = [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
});

mostrarCarrito();
