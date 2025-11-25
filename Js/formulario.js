const form = document.getElementById("registroForm");
const formContainer = document.getElementById("formulario");
const successContainer = document.getElementById("exito");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value;
  localStorage.setItem("usuarioNombre", nombre); // Guarda el nombre

  formContainer.style.display = "none";
  successContainer.style.display = "block"; // Muestra pantalla flotante
});
