// Menú desplegable para pantallas pequeñas
const botonMenu = document.querySelector(".menu-toggle");
const navegacion = document.querySelector(".nav-links");

if (botonMenu && navegacion) {
    botonMenu.addEventListener("click", function () {
        navegacion.classList.toggle("open");
        const estaAbierto = navegacion.classList.contains("open");
        botonMenu.setAttribute("aria-expanded", estaAbierto);
    });
}

// Cerrar el menú al hacer clic en cualquier enlace
const enlaces = document.querySelectorAll(".nav-links a");
enlaces.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        if (navegacion && botonMenu) {
            navegacion.classList.remove("open");
            botonMenu.setAttribute("aria-expanded", "false");
        }
    });
});

// Actualizar automáticamente el año en el footer
const anio = document.getElementById("year");
if (anio) {
    anio.textContent = new Date().getFullYear();
}