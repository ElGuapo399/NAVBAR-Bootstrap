document.addEventListener("DOMContentLoaded", function() {
    // 1. Definimos el HTML del menú (Estructura Personalizada)
    const menuHTML = `
    <nav>
        <div class="nav-container">
            <a href="index.html">Inicio</a>
            <a href="Trayectoria.html">Trayectoria</a>
            <a href="Hobbies.html">Hobbies</a>
            <a href="Contacto.html">Contacto</a>
        </div>
    </nav>
    `;

    // 2. Insertamos el menú al principio de la página
    document.body.insertAdjacentHTML("afterbegin", menuHTML);

    // 3. (Opcional) Resaltar en qué página estamos
    const currentPath = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll('nav a');
    
    links.forEach(link => {
        // Si el enlace coincide con la página actual (o si es index y estamos en la raíz)
        if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.style.backgroundColor = "black"; // Lo dejamos marcado como si estuviera en hover
        }
    });
});