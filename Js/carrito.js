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
        <img src="productos/${producto.img}" class="me-3" style="width:80px; height:80px; object-fit:cover;">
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

  // ⭐ Guardar en LocalStorage
  localStorage.setItem("totalCarrito", total.toFixed(2));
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

 // VALIDAR LOGIN ANTES DE PAGAR
document.getElementById("btnPagar").addEventListener("click", function () {
  const usuario = localStorage.getItem("usuarioNombre");

  if (!usuario) {
    alert("Inicia sesión primero para poder pagar 😊");
  } else {
    window.location.href = "pago.html";
  }
});
//OTROS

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
