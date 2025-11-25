document.addEventListener("DOMContentLoaded", function () {
  aplicarTema();

  const loginBtn = document.getElementById("btn-login");
  const usuarioNombre = localStorage.getItem("usuarioNombre");

  if (usuarioNombre) {
    loginBtn.innerHTML = `Hola, <strong>${usuarioNombre}</strong>`;
    loginBtn.classList.add("logueado");
  }

  // Crear menú principal
  const menu = document.createElement("div");
  menu.id = "logoutMenu";
  Object.assign(menu.style, {
    position: "absolute",
    top: "70px",
    right: "30px",
    background: "#fff",
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    zIndex: "2000",
    display: "none",
    flexDirection: "column",
    gap: "8px",
    minWidth: "180px",
    color: "#000",
    opacity: "0",
    transition: "opacity 0.4s, transform 0.4s",
    transform: "translateY(-10px)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  });

  menu.innerHTML = `
      <div id="cambiarColor" style="color:black; position: relative; font-weight: 500; display: flex; justify-content: space-between; align-items: center;">Cambiar fondo ▼</div>
      <div id="cerrarSesion" style="color:black; font-weight: 500; padding: 6px 8px; border-radius: 5px; transition: all 0.3s; box-shadow: inset 0 0 0 rgba(0,0,0,0);">Cerrar sesión</div>
  `;

  const subMenu = document.createElement("div");
  subMenu.id = "subMenuColores";
  Object.assign(subMenu.style, {
    display: "none",
    flexDirection: "column",
    gap: "5px",
    paddingLeft: "10px",
    transition: "opacity 0.4s, transform 0.4s",
    opacity: "0",
    transform: "translateY(-10px)",
  });

  subMenu.innerHTML = `
      <div id="claro" style="color: #FFA500; display:flex; align-items:center; gap:5px; padding: 6px 8px; border-radius:5px; transition: all 0.3s;">☀️ Modo Claro</div>
      <div id="oscuro" style="color: #4B4B4B; display:flex; align-items:center; gap:5px; padding: 6px 8px; border-radius:5px; transition: all 0.3s;">🌙 Modo Oscuro</div>
      <div id="verde" style="color: #2E8B57; display:flex; align-items:center; gap:5px; padding: 6px 8px; border-radius:5px; transition: all 0.3s;">🍃 Modo Verde</div>
  `;

  const cambiarColorDiv = menu.querySelector("#cambiarColor");
  cambiarColorDiv.appendChild(subMenu);

  document.body.appendChild(menu);

  // Funciones de transición
  function showMenu() {
    menu.style.display = "flex";
    setTimeout(() => { menu.style.opacity = "1"; menu.style.transform = "translateY(0)"; }, 10);
  }
  function hideMenu() {
    menu.style.opacity = "0";
    menu.style.transform = "translateY(-10px)";
    setTimeout(() => { menu.style.display = "none"; hideSubMenu(); }, 400);
  }
  function showSubMenu() {
    subMenu.style.display = "flex";
    setTimeout(() => { subMenu.style.opacity = "1"; subMenu.style.transform = "translateY(0)"; }, 10);
  }
  function hideSubMenu() {
    subMenu.style.opacity = "0";
    subMenu.style.transform = "translateY(-10px)";
    setTimeout(() => { subMenu.style.display = "none"; }, 400);
  }

  // Hover submenú
  cambiarColorDiv.addEventListener("mouseenter", showSubMenu);
  cambiarColorDiv.addEventListener("mouseleave", hideSubMenu);
  subMenu.addEventListener("mouseenter", showSubMenu);
  subMenu.addEventListener("mouseleave", hideSubMenu);

  // Hover efectos dinámicos para opciones
  subMenu.querySelectorAll("div").forEach(item => {
    const icon = item.innerHTML.slice(0, 2); // tomar el símbolo
    item.addEventListener("mouseenter", () => {
      item.style.backgroundColor = "#f0f0f0";
      item.style.transform = "translateX(5px)";
      // animación simple para icono
      item.innerHTML = `<span style="display:inline-block; transition: transform 0.4s; transform: rotate(20deg)">${icon}</span>` + item.innerHTML.slice(2);
    });
    item.addEventListener("mouseleave", () => {
      item.style.backgroundColor = "transparent";
      item.style.transform = "translateX(0)";
      item.innerHTML = item.innerHTML.replace(/<span.*?>(.*?)<\/span>/, "$1");
    });
  });

  // Hover para cerrar sesión
  const cerrarSesionDiv = menu.querySelector("#cerrarSesion");
  cerrarSesionDiv.addEventListener("mouseenter", e => {
    e.target.style.backgroundColor = "#000000ff";
    e.target.style.boxShadow = "inset 0 0 5px rgba(0,0,0,0.1)";
    e.target.style.transform = "translateX(3px)";
  });
  cerrarSesionDiv.addEventListener("mouseleave", e => {
    e.target.style.backgroundColor = "transparent";
    e.target.style.boxShadow = "inset 0 0 0 rgba(0,0,0,0)";
    e.target.style.transform = "translateX(0)";
  });

  // Aplicar tema al hacer clic
  document.getElementById("claro").addEventListener("click", function () {
    localStorage.setItem("temaFondo", "claro");
    aplicarTema();
  });
  document.getElementById("oscuro").addEventListener("click", function () {
    localStorage.setItem("temaFondo", "oscuro");
    aplicarTema();
  });
  document.getElementById("verde").addEventListener("click", function () {
    localStorage.setItem("temaFondo", "verde");
    aplicarTema();
  });

  // Cerrar sesión
  cerrarSesionDiv.addEventListener("click", function () {
    localStorage.removeItem("usuarioNombre");
    loginBtn.innerHTML = "Iniciar sesión";
    hideMenu();
    location.reload();
  });

  // Mostrar/ocultar menú con clic
  [loginBtn, document.getElementById("flecha-login")].forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (menu.style.display === "flex") hideMenu();
      else showMenu();
    });
  });

  // Cerrar menú si se hace clic fuera
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && e.target !== loginBtn && e.target !== document.getElementById("flecha-login")) {
      hideMenu();
    }
  });
});

// Función que aplica el tema guardado
function aplicarTema() {
  const tema = localStorage.getItem("temaFondo");
  if (tema === "oscuro") {
    document.body.style.backgroundColor = "#121212";
    document.body.style.color = "#4e942bff";
  } else if (tema === "verde") {
    document.body.style.backgroundColor = "#74ee84ff";
    document.body.style.color = "#6bd33bff";
  } else {
    document.body.style.backgroundColor = "#fff";
    document.body.style.color = "#333";
  }
}
