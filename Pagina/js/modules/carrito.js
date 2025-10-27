// js/modules/carrito.js - MÓDULO DEL CARRITO

let carrito = cargarDeLocalStorage('carrito') || [];

const productos = [
    { id: 1, nombre: 'Costillas BBQ Phoenix', precio: 22.99, categoria: 'plato_principal', imagen: '🍖' },
    { id: 2, nombre: 'Pollo al Fuego', precio: 18.99, categoria: 'plato_principal', imagen: '🍗' },
    { id: 3, nombre: 'Filete Renacimiento', precio: 26.99, categoria: 'plato_principal', imagen: '🥩' },
    { id: 4, nombre: 'Alitas del Fénix', precio: 14.99, categoria: 'especialidad', imagen: '🔥' },
    { id: 5, nombre: 'Pasta Arrabbiata', precio: 16.99, categoria: 'pasta', imagen: '🍝' },
    { id: 6, nombre: 'Coca Cola', precio: 3.99, categoria: 'bebida', imagen: '🥤' },
    { id: 7, nombre: 'Cerveza Artesanal', precio: 5.99, categoria: 'bebida', imagen: '🍺' },
    { id: 8, nombre: 'Agua Mineral', precio: 2.99, categoria: 'bebida', imagen: '💧' }
];

// Agregar producto al carrito
function agregarAlCarrito(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    
    if (producto) {
        const itemExistente = carrito.find(item => item.id === idProducto);
        
        if (itemExistente) {
            itemExistente.cantidad++;
        } else {
            carrito.push({
                ...producto,
                cantidad: 1
            });
        }
        
        guardarCarrito();
        actualizarCarrito();
        mostrarNotificacion(`✅ ${producto.nombre} agregado al carrito!`);
    }
}

// Eliminar producto del carrito
function eliminarDelCarrito(idProducto) {
    const itemIndex = carrito.findIndex(item => item.id === idProducto);
    
    if (itemIndex !== -1) {
        const itemNombre = carrito[itemIndex].nombre;
        carrito.splice(itemIndex, 1);
        guardarCarrito();
        actualizarCarrito();
        mostrarNotificacion(`❌ ${itemNombre} eliminado del carrito`);
    }
}

// Cambiar cantidad de producto
function cambiarCantidad(idProducto, cambio) {
    const item = carrito.find(item => item.id === idProducto);
    
    if (item) {
        item.cantidad += cambio;
        
        if (item.cantidad <= 0) {
            eliminarDelCarrito(idProducto);
        } else {
            guardarCarrito();
            actualizarCarrito();
        }
    }
}

// Guardar carrito en localStorage
function guardarCarrito() {
    guardarEnLocalStorage('carrito', carrito);
}

// Actualizar visualización del carrito
function actualizarCarrito() {
    const carritoCount = document.getElementById('carrito-count');
    const carritoItems = document.getElementById('carrito-items');
    const carritoTotal = document.getElementById('carrito-total');
    
    // Actualizar contador
    if (carritoCount) {
        const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        carritoCount.textContent = totalItems;
        carritoCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    // Actualizar items del carrito
    if (carritoItems && carritoTotal) {
        if (carrito.length === 0) {
            carritoItems.innerHTML = '<div class="carrito-vacio">🛒 Tu carrito está vacío</div>';
            carritoTotal.textContent = '0.00';
        } else {
            let html = '';
            let total = 0;
            
            carrito.forEach(item => {
                const subtotal = item.precio * item.cantidad;
                total += subtotal;
                
                html += `
                    <div class="carrito-item">
                        <span class="item-imagen">${item.imagen}</span>
                        <div class="item-info">
                            <span class="item-nombre">${item.nombre}</span>
                            <span class="item-precio">$${item.precio} c/u</span>
                        </div>
                        <div class="item-controls">
                            <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
                            <span class="item-cantidad">${item.cantidad}</span>
                            <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                        </div>
                        <span class="item-subtotal">$${subtotal.toFixed(2)}</span>
                        <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">🗑️</button>
                    </div>
                `;
            });
            
            carritoItems.innerHTML = html;
            carritoTotal.textContent = total.toFixed(2);
        }
    }
}

// Toggle del carrito
function toggleCarrito() {
    const carrito = document.getElementById('carrito');
    carrito.classList.toggle('abierto');
}

// Realizar pedido
function realizarPedido() {
    if (carrito.length === 0) {
        mostrarNotificacion('🛒 Tu carrito está vacío', 'error');
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const confirmar = confirm(`¿Confirmar pedido por $${total.toFixed(2)}?`);
    
    if (confirmar) {
        // Crear objeto pedido
        const pedido = {
            id: Date.now(),
            items: [...carrito],
            total: total,
            fecha: new Date().toISOString(),
            estado: 'pendiente',
            cliente: getUsuarioActual()?.nombre || 'Cliente'
        };
        
        // Guardar pedido
        const pedidos = cargarDeLocalStorage('pedidos') || [];
        pedidos.push(pedido);
        guardarEnLocalStorage('pedidos', pedidos);
        
        // Limpiar carrito
        carrito.length = 0;
        guardarCarrito();
        actualizarCarrito();
        toggleCarrito();
        
        mostrarNotificacion('🎉 ¡Pedido realizado con éxito! Te contactaremos pronto.');
    }
}

// Cerrar banner promocional
function cerrarPromo() {
    const banner = document.querySelector('.promo-banner');
    if (banner) {
        banner.style.display = 'none';
    }
}

// Inicializar carrito
function inicializarCarrito() {
    actualizarCarrito();
    
    // Cerrar carrito al hacer click fuera
    document.addEventListener('click', function(e) {
        const carrito = document.getElementById('carrito');
        const carritoBtn = document.querySelector('.carrito-btn');
        
        if (carrito && carrito.classList.contains('abierto') && 
            !carrito.contains(e.target) && 
            !carritoBtn.contains(e.target)) {
            carrito.classList.remove('abierto');
        }
    });
}

// Exportar funciones
window.agregarAlCarrito = agregarAlCarrito;
window.eliminarDelCarrito = eliminarDelCarrito;
window.cambiarCantidad = cambiarCantidad;
window.toggleCarrito = toggleCarrito;
window.realizarPedido = realizarPedido;
window.cerrarPromo = cerrarPromo;
window.inicializarCarrito = inicializarCarrito;
window.actualizarCarrito = actualizarCarrito;