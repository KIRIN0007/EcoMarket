// BUSCADOR MEJORADO PARA PRODUCTOS DEL HTML
// Detecta escritura en el buscador automáticamente
function buscarProducto() {
  const texto = document.getElementById("buscador").value.toLowerCase();

  document.querySelectorAll(".cardProducto").forEach(card => {
    const nombreProducto = card.querySelector("h5").innerText.toLowerCase();
    card.style.display = nombreProducto.includes(texto) ? "block" : "none";
  });
}


// MODAL DETALLE
function verDetalle(nombre, precio, img, descripcion) {
  document.getElementById("modalImg").src = "productos/" + img;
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

// FUNCION PARA MOSTRAR PRODUCTOS POR CATEGORIA
function mostrarCategoria(categoria) {
  const contenedor = document.getElementById("listaProductos");
  contenedor.innerHTML = "";}


// Mostrar categoría por defecto al car// --- Productos Destacados para Index ---
  const productosIndex = [

 
    {nombre:"Manzana", precio:6, img:"manzana.jpg", desc:"Zona: Lima, Vitamina C"},
    {nombre:"Plátano", precio:4, img:"banana.jpg", desc:"Zona: Ica, Potasio"},
    {nombre:"Fresas", precio:8, img:"fresas.jpg", desc:"Zona: Junín, Antioxidantes"},
    {nombre:"Naranja", precio:5.5, img:"naranja.jpg", desc:"Zona: Lima, Vitamina C"},
    {nombre:"Ajo", precio:5, img:"ajo.jpg", desc:"Zona: Lima, Antibacteriano"},
    {nombre:"Camote", precio:4.5, img:"camote.jpg", desc:"Zona: Cusco, Vitamina A"},
    {nombre:"Apio", precio:3.5, img:"apio.jpg", desc:"Zona: Lima, Fibra"},
    {nombre:"Avena", precio:7.5, img:"avena.jpg", desc:"Zona: Lima, Fibra"},
    {nombre:"Quinua", precio:9, img:"quinua.jpg", desc:"Zona: Cusco, Proteína"},
    {nombre:"Arroz", precio:5, img:"arroz.jpg", desc:"Zona: Lambayeque, Carbohidratos"},
    {nombre:"Cañihua", precio:10, img:"canihua.jpg", desc:"Zona: Puno, Proteína"},
    {nombre:"Trigo", precio:8, img:"trigo.jpg", desc:"Zona: Lima, Carbohidratos"},
    {nombre:"Piña", precio:7, img:"piña.jpg", desc:"Zona: Piura, Bromelina"},
    {nombre:"Papaya", precio:6.8, img:"papaya.jpg", desc:"Zona: Amazonas, Vitamina A"},
    {nombre:"Mango", precio:9, img:"mango.jpg", desc:"Zona: Lambayeque, Vitamina A"},
    {nombre:"Sandía", precio:12, img:"sandia.jpg", desc:"Zona: Lima, Hidratante"},
    {nombre:"Uva", precio:10, img:"uva.jpg", desc:"Zona: Ica, Antioxidantes"},
    {nombre:"Melón", precio:11, img:"melon.jpg", desc:"Zona: Lambayeque, Vitamina C"},
    {nombre:"Zanahoria", precio:3, img:"zanahoria.jpg", desc:"Zona: Lima, Vitamina A"},
    {nombre:"Lechuga", precio:2.5, img:"lechuga.jpg", desc:"Zona: Lima, Fibra"},
    {nombre:"Tomate", precio:4.8, img:"tomate.jpg", desc:"Zona: Arequipa, Licopeno"},
    {nombre:"Cebolla", precio:3.4, img:"cebolla.jpg", desc:"Zona: Lima, Antioxidantes"},
    {nombre:"Brócoli", precio:7, img:"brocoli.jpg", desc:"Zona: Lima, Vitamina K"},
    {nombre:"Coliflor", precio:6, img:"coliflor.jpg", desc:"Zona: Lima, Vitamina C"},
    {nombre:"Espinaca", precio:4, img:"espinaca.jpg", desc:"Zona: Junín, Hierro"},
    {nombre:"Kiwicha", precio:12, img:"kiwicha.jpg", desc:"Zona: Cusco, Proteína"},
    {nombre:"Chía", precio:15, img:"chia.jpg", desc:"Zona: Arequipa, Omega-3"},
    {nombre:"Maíz morado", precio:6, img:"maiz.jpg", desc:"Zona: Cusco, Antioxidantes"},
    {nombre:"Cuscús", precio:14, img:"cuscus.jpg", desc:"Zona: Lima, Carbohidratos"},
    {nombre:"Harina de Maíz", precio:9, img:"harina.jpg", desc:"Zona: Lima, Carbohidratos"},
    {nombre:"Mermelada", precio:10, img:"mermelada.jpg", desc:"Mermelada artesanal, Dulce natural"},
    {nombre:"Miel de abeja", precio:18, img:"miel.jpg", desc:"Pura, Sin aditivos"},
    {nombre:"Aceitunas", precio:12, img:"aceitunas.jpg", desc:"Verdes, Ricas en grasa saludable"},
    {nombre:"Atún en lata", precio:9, img:"atun.jpg", desc:"Proteína alta, Omega-3"},
    {nombre:"Salsa de tomate", precio:8, img:"salsa.jpg", desc:"Casera, Natural"},
    {nombre:"Aceite de oliva", precio:25, img:"aceite.jpg", desc:"Extra virgen, Rico en antioxidantes"},
    {nombre:"Yogurt", precio:6, img:"yogurt.jpg", desc:"Natural, Rico en probióticos"},
    {nombre:"Mayonesa", precio:5, img:"mayonesa.jpg", desc:"Casera, Suave sabor"},
    {nombre:"Vinagre", precio:7, img:"vinagre.jpg", desc:"Artesanal, Ideal para ensaladas"},
    {nombre:"Conserva de durazno", precio:13, img:"durazno.jpg", desc:"Dulce natural, Sin colorantes"},
    {nombre:"Cucharones de cocina", precio:40, img:"cucharones.jpg", desc:"Juego de cucharones"},
    {nombre:"Cuchillo profesional", precio:25, img:"cuchillo.jpg", desc:"Cuchillo de chef"},
    {nombre:"Jarra de vidrio", precio:18, img:"jarra.jpg", desc:"Jarra resistente"},
    {nombre:"Bolsas de tela", precio:10, img:"bolsatela.jpg", desc:"Bolsa reutilizable"},
    {nombre:"Taper reutilizable", precio:12, img:"taper.jpg", desc:"Envase hermético"},
    {nombre:"Tabla de picar", precio:20, img:"tabla.jpg", desc:"Tabla bambú"},
    {nombre:"Colador metálico", precio:16, img:"colador.jpg", desc:"Colador acero"},
    {nombre:"Termo ecológico", precio:35, img:"termo.jpg", desc:"Termo acero"},
    {nombre:"Batidor manual", precio:11, img:"batidor.jpg", desc:"Batidor acero"},
    {nombre:"Rodillo de madera", precio:15, img:"rodillo.jpg", desc:"Rodillo repostería"},
  ]


  const contenedorIndex = document.getElementById("listaProductosIndex");

productosIndex.slice(0,8).forEach(p => {
  contenedorIndex.innerHTML += `
    <div class="col-md-3 cardProducto">
      <div class="card p-2 shadow-sm">
        <img src="productos/${p.img}" class="card-img-top">
        <h5 class="text-center mt-2" >${p.nombre}</h5>
        <p class="text-center">S/ ${p.precio.toFixed(2)}</p>
        <button class="btn btn-success w-100" 
                onclick="agregarAlCarrito('${p.nombre}', ${p.precio}, '${p.img}')">
          Agregar al carrito
          
        </button>
      </div>
    </div>
  `;
});
  // --- BUSCADOR PARA LOS PRODUCTOS DEL INDEX ---
document.getElementById("buscador").addEventListener("input", buscarProducto);

function buscarProducto() {
  const texto = document.getElementById("buscador").value.toLowerCase();

  document.querySelectorAll(".cardProducto").forEach(card => {
    const nombreProducto = card.querySelector("h5").innerText.toLowerCase();

    card.style.display = nombreProducto.includes(texto) ? "block" : "none";
  });
}
// ENLACE A CARRITO
const btnCarrito = document.getElementById("btn-carrito");
btnCarrito.addEventListener("click", () => {
  window.location.href = "carrito.html";
});
  // --- Función agregar al carrito con toast ---
  function agregarAlCarrito(nombre, precio, img) {
    const producto = { nombre, precio, img };
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(producto);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarToast(`${nombre} agregado al carrito 🛒`);
  }

  function mostrarToast(mensaje) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast-message p-2 mb-2 shadow rounded text-white bg-success";
    toast.style.minWidth = "200px";
    toast.style.cursor = "pointer";
    toast.innerText = mensaje;
    toast.addEventListener("click", () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

