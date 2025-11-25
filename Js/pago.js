let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// MOSTRAR CARRITO Y CALCULAR TOTAL + DESCUENTO AUTOMÁTICO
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

  document.getElementById("totalFinal").innerText = total.toFixed(2);
  localStorage.setItem("totalCarrito", total.toFixed(2));

  // APLICAR DESCUENTO AUTOMÁTICO
  if (total >= 100) {
    let nuevo = total * 0.90;
    document.getElementById("nuevoTotal").innerText = nuevo.toFixed(2);
    document.getElementById("descuentoBox").classList.remove("d-none");
  } else {
    document.getElementById("descuentoBox").classList.add("d-none");
    document.getElementById("nuevoTotal").innerText = "";
  }
}

// ELIMINAR PRODUCTO
function eliminarProducto(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

// MODAL GENERAL
function abrirModal() {
  if (!metodoSeleccionado) {
    mostrarErrorGeneral("⚠ Por favor seleccione un método de pago.");
    return;
  }
  document.getElementById("modalPago").style.display = "flex";
}

function cerrarModal() {
  // Vaciar carrito y totales
  carrito = [];
  localStorage.removeItem("carrito");
  localStorage.removeItem("totalCarrito");

  // Cerrar modal y volver al inicio
  document.getElementById("modalExito").style.display = "none";
  window.location.href = "index.html";
}

// SELECCIÓN DE MÉTODO DE PAGO
const metodos = document.querySelectorAll(".metodo-pago");
let metodoSeleccionado = null;

metodos.forEach(metodo => {
  metodo.addEventListener("click", () => {
    metodos.forEach(btn => btn.classList.remove("selected"));
    metodo.classList.add("selected");
    metodoSeleccionado = metodo.querySelector("input").value;
    console.log("Método elegido:", metodoSeleccionado);
  });
});

// FORM TARJETA VISUAL
document.querySelectorAll("input[name='pago']").forEach(radio => {
  radio.addEventListener("change", function () {
    const formTarjeta = document.getElementById("form-tarjeta");
    formTarjeta.style.display = (this.value === "tarjeta") ? "block" : "none";
  });
});

// BOTÓN PAGAR
document.getElementById("btnPagar").addEventListener("click", function () {
  const metodo = document.querySelector("input[name='pago']:checked");
  const errorMsg = document.getElementById("errorPago");

  if (!metodo) {
    errorMsg.textContent = "❌ Seleccione un método de pago";
    return;
  }

  // VALIDAR DIRECCIÓN OBLIGATORIA (AÑADIDO)
  const inputDireccion = document.getElementById("direccion");
  if (inputDireccion.value.trim() === "") {
    inputDireccion.classList.add("input-error");
    errorMsg.textContent = "❌ Ingrese la dirección de entrega";
    setTimeout(() => inputDireccion.classList.remove("input-error"), 800);
    return;
  }

  // VALIDACIÓN SI ES TARJETA
  if (metodo.value === "tarjeta") {
    const numero = document.getElementById("numeroTarjeta").value.replace(/\s/g, "").trim();
    const fecha = document.getElementById("fechaTarjeta").value.trim();
    const cvc = document.getElementById("cvcTarjeta").value.trim();

    if (!/^[0-9]{16}$/.test(numero)) {
      errorMsg.textContent = "❌ El número de tarjeta debe tener 16 dígitos";
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(fecha)) {
      errorMsg.textContent = "❌ La fecha debe ser MM/AA";
      return;
    }

    const [mes, año] = fecha.split("/");
    const añoActual = new Date().getFullYear() % 100;
    const mesActual = new Date().getMonth() + 1;

    if (parseInt(año) < añoActual || (parseInt(año) === añoActual && parseInt(mes) < mesActual)) {
      errorMsg.textContent = "❌ La tarjeta está vencida";
      return;
    }

    if (!/^[0-9]{3}$/.test(cvc)) {
      errorMsg.textContent = "❌ El CVC debe tener 3 dígitos";
      return;
    }
  }

  // TOMAR EL MONTO FINAL (CON DESCUENTO SI EXISTE)
  let totalNormal = document.getElementById("totalFinal").textContent.trim();
  let totalDescuento = document.getElementById("nuevoTotal").textContent.trim();
  const totalPagar = (totalDescuento !== "") ? totalDescuento : totalNormal;

  // MOSTRAR EN MODAL FINAL
  document.getElementById("montoFinal").textContent = "S/ " + totalPagar;
  document.getElementById("metodoSeleccionado").textContent = metodo.value.toUpperCase();
  document.getElementById("modalExito").style.display = "flex";
});

// FORMATEO TARJETA Y CAMPOS
const inputTarjeta = document.getElementById("numeroTarjeta");
inputTarjeta.addEventListener("input", function (e) {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 16) value = value.slice(0, 16);
  value = value.replace(/(.{4})/g, "$1 ").trim();
  e.target.value = value;
});

const inputFecha = document.getElementById("fechaTarjeta");
inputFecha.addEventListener("input", function (e) {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 4) value = value.slice(0, 4);
  if (value.length >= 3) value = value.slice(0, 2) + "/" + value.slice(2);
  e.target.value = value;
});

document.getElementById("cvcTarjeta").addEventListener("input", function (e) {
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 3);
});

// ERROR GENERAL
function mostrarErrorGeneral(msg) {
  const error = document.getElementById("errorGeneral");
  error.textContent = msg;
  error.style.display = "block";
  setTimeout(() => { error.style.display = "none"; }, 3500);
}

// INICIALIZAR
mostrarCarrito();
