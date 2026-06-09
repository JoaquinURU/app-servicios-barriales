// 1. Obtener el ID del comercio desde la URL (ej: ?id=2)
const urlParams = new URLSearchParams(window.location.search);
const idComercio = parseInt(urlParams.get('id'));

// 2. Buscar el comercio correspondiente en nuestro array global (de data.js)
const comercioSeleccionado = comercios.find(c => c.id === idComercio);

// 3. Si el comercio existe, inyectamos sus datos reales en el HTML
if (comercioSeleccionado) {
    document.getElementById('detalle-imagen').src = comercioSeleccionado.imagen;
    document.getElementById('detalle-imagen').alt = comercioSeleccionado.nombre;
    document.getElementById('detalle-categoria').innerText = comercioSeleccionado.categoria.toUpperCase();
    document.getElementById('detalle-nombre').innerText = comercioSeleccionado.nombre;
    document.getElementById('detalle-descripcion').innerText = comercioComercioTexto(comercioSeleccionado);
    document.getElementById('detalle-direccion').innerText = comercioSeleccionado.direccion;
    
    // Configurar enlace dinámico de WhatsApp
    document.getElementById('detalle-whatsapp').href = `https://wa.me/${comercioSeleccionado.whatsapp}?text=Hola!%20Te%20contacto%20desde%20la%20App%20Barrial`;
} else {
    // Si no se encuentra el ID, muestra un mensaje de error limpio
    document.querySelector('main').innerHTML = `
        <div style="background-color: var(--bg-card); padding: 3rem; text-align: center; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
            <h2>Comercio no encontrado</h2>
            <p style="color: var(--text-muted); margin: 1rem 0 2rem 0;">El perfil que estás intentando ver no existe o fue dado de baja.</p>
            <a href="index.html" class="btn-whatsapp" style="text-decoration: none; display: inline-block;">Volver al Inicio</a>
        </div>
    `;
}

// Función auxiliar para rellenar texto extendido si hiciera falta
function comercioComercioTexto(comercio) {
    return comercio.descripcion;
}