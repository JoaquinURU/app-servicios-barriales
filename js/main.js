const contenedor = document.getElementById('contenedor-comercios');
const buscador = document.getElementById('buscador');
const botonesCategoria = document.querySelectorAll('.btn-cat');

let categoriaActual = 'todos';

function mostrarComercios(listaComercios) {
    contenedor.innerHTML = "";

    if (listaComercios.length === 0) {
        contenedor.innerHTML = `<p class="no-resultados">No se encontraron comercios que coincidan con la búsqueda.</p>`;
        return;
    }

    listaComercios.forEach(comercio => {
        const tarjeta = `
            <div class="tarjeta-comercio">
                <a href="negocio.html?id=${comercio.id}">
                    <img src="${comercio.imagen}" alt="${comercio.nombre}" style="cursor: pointer; width: 100%;">
                </a>
                <div class="tarjeta-info">
                    <a href="negocio.html?id=${comercio.id}" style="text-decoration: none; color: inherit;">
                        <h3>${comercio.nombre}</h3>
                    </a>
                    <p class="categoria-etiqueta">${comercio.categoria.toUpperCase()}</p>
                    <p class="descripcion">${comercio.descripcion}</p>
                    <p class="direccion">📍 ${comercio.direccion}</p>
                    <a href="https://wa.me/${comercio.whatsapp}?text=Hola!%20Vi%20tu%20perfil%20en%20la%20App%20Barrial" 
                       target="_blank" 
                       class="btn-whatsapp">
                       Contactar por WhatsApp
                    </a>
                </div>
            </div>
        `;
        contenedor.innerHTML += tarjeta;
    });
}

function filtrarComercios() {
    const textoBusqueda = buscador.value.toLowerCase();

    const comerciosFiltrados = comercios.filter(comercio => {
        const coincideCategoria = (categoriaActual === 'todos' || comercio.categoria === categoriaActual);
        const coincideBuscador = comercio.nombre.toLowerCase().includes(textoBusqueda) || 
                                 comercio.descripcion.toLowerCase().includes(textoBusqueda) ||
                                 comercio.categoria.toLowerCase().includes(textoBusqueda);

        return coincideCategoria && coincideBuscador;
    });

    mostrarComercios(comerciosFiltrados);
}

buscador.addEventListener('input', filtrarComercios);

botonesCategoria.forEach(boton => {
    boton.addEventListener('click', (e) => {
        categoriaActual = e.target.dataset.categoria;
        filtrarComercios();
    });
});

// Inicialización
mostrarComercios(comercios);