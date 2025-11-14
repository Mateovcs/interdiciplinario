// js/pages/admin.js - PANEL DE ADMINISTRACIÓN

// Cargar dashboard
function cargarDashboard() {
    if (!verificarPermisos('admin')) return;
    
    const usuario = getUsuarioActual();
    document.getElementById('admin-name').textContent = usuario.nombre;
    
    cargarEstadisticas();
    cargarReservasRecientes();
    cargarPedidosPendientes();
}

// Cargar estadísticas
function cargarEstadisticas() {
    const reservas = cargarDeLocalStorage('reservas') || [];
    const pedidos = cargarDeLocalStorage('pedidos') || [];
    
    const estadisticas = {
        reservasHoy: reservas.filter(r => r.fecha === getFechaActual()).length,
        totalReservas: reservas.length,
        pedidosPendientes: pedidos.filter(p => p.estado === 'pendiente').length,
        ingresosMes: calcularIngresosMes(pedidos)
    };
    
    document.getElementById('reservas-hoy').textContent = estadisticas.reservasHoy;
    document.getElementById('total-reservas').textContent = estadisticas.totalReservas;
    document.getElementById('pedidos-pendientes').textContent = estadisticas.pedidosPendientes;
    document.getElementById('ingresos-mes').textContent = `$${estadisticas.ingresosMes}`;
}

// Calcular ingresos del mes
function calcularIngresosMes(pedidos) {
    const mesActual = new Date().getMonth();
    const pedidosMes = pedidos.filter(p => {
        const fechaPedido = new Date(p.fecha);
        return fechaPedido.getMonth() === mesActual && p.estado === 'entregado';
    });
    
    return pedidosMes.reduce((total, pedido) => total + pedido.total, 0).toFixed(2);
}

// Cargar reservas recientes
function cargarReservasRecientes() {
    const reservas = cargarDeLocalStorage('reservas') || [];
    const contenedor = document.getElementById('reservas-recientes');
    
    if (reservas.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No hay reservas recientes</p>';
        return;
    }
    
    const reservasRecientes = reservas.slice(-5).reverse();
    
    let html = '';
    reservasRecientes.forEach(reserva => {
        html += `
            <div class="reserva-item">
                <div class="reserva-info">
                    <strong>${reserva.nombre}</strong>
                    <span>${reserva.fecha} a las ${reserva.hora}</span>
                    <span>${reserva.personas} personas</span>
                </div>
                <span class="estado ${reserva.estado}">${reserva.estado}</span>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Cargar pedidos pendientes
function cargarPedidosPendientes() {
    const pedidos = cargarDeLocalStorage('pedidos') || [];
    const contenedor = document.getElementById('pedidos-pendientes-list');
    
    const pedidosPendientes = pedidos.filter(p => p.estado === 'pendiente');
    
    if (pedidosPendientes.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No hay pedidos pendientes</p>';
        return;
    }
    
    let html = '';
    pedidosPendientes.forEach(pedido => {
        html += `
            <div class="pedido-item">
                <div class="pedido-info">
                    <strong>Pedido #${pedido.id.toString().slice(-4)}</strong>
                    <span>Cliente: ${pedido.cliente}</span>
                    <span>Total: $${pedido.total}</span>
                </div>
                <button onclick="marcarPedidoEntregado(${pedido.id})" class="btn-entregado">Marcar Entregado</button>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Marcar pedido como entregado
function marcarPedidoEntregado(id) {
    let pedidos = cargarDeLocalStorage('pedidos') || [];
    pedidos = pedidos.map(pedido => {
        if (pedido.id === id) {
            return { ...pedido, estado: 'entregado' };
        }
        return pedido;
    });
    
    guardarEnLocalStorage('pedidos', pedidos);
    cargarPedidosPendientes();
    cargarEstadisticas();
    mostrarNotificacion('Pedido marcado como entregado');
}

// Gestionar reservas
function gestionarReservas() {
    const reservas = cargarDeLocalStorage('reservas') || [];
    const contenedor = document.getElementById('gestion-contenido');
    
    if (reservas.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No hay reservas para gestionar</p>';
        return;
    }
    
    let html = '<div class="reservas-lista">';
    
    reservas.forEach(reserva => {
        html += `
            <div class="reserva-admin-card">
                <div class="reserva-header">
                    <h4>${reserva.nombre} - ${reserva.telefono}</h4>
                    <span class="estado ${reserva.estado}">${reserva.estado.toUpperCase()}</span>
                </div>
                <div class="reserva-info">
                    <p><strong>Fecha:</strong> ${reserva.fecha}</p>
                    <p><strong>Hora:</strong> ${reserva.hora}</p>
                    <p><strong>Personas:</strong> ${reserva.personas}</p>
                    <p><strong>Creado:</strong> ${new Date(reserva.fechaCreacion).toLocaleDateString()}</p>
                </div>
                <div class="reserva-actions">
                    <button onclick="cambiarEstadoReserva(${reserva.id}, 'confirmada')" class="btn-confirmar">Confirmar</button>
                    <button onclick="cambiarEstadoReserva(${reserva.id}, 'cancelada')" class="btn-cancelar">Cancelar</button>
                    <button onclick="eliminarReserva(${reserva.id})" class="btn-eliminar">Eliminar</button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    contenedor.innerHTML = html;
}

// Cambiar estado de reserva
function cambiarEstadoReserva(id, nuevoEstado) {
    let reservas = cargarDeLocalStorage('reservas') || [];
    reservas = reservas.map(reserva => {
        if (reserva.id === id) {
            return { ...reserva, estado: nuevoEstado };
        }
        return reserva;
    });
    
    guardarEnLocalStorage('reservas', reservas);
    gestionarReservas();
    cargarEstadisticas();
    mostrarNotificacion(`Reserva ${nuevoEstado}`);
}

// Eliminar reserva
function eliminarReserva(id) {
    if (confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
        let reservas = cargarDeLocalStorage('reservas') || [];
        reservas = reservas.filter(r => r.id !== id);
        guardarEnLocalStorage('reservas', reservas);
        gestionarReservas();
        cargarEstadisticas();
        mostrarNotificacion('Reserva eliminada');
    }
}

// Cambiar sección
function cambiarSeccion(seccion) {
    document.querySelectorAll('.admin-section').forEach(sec => {
        sec.style.display = 'none';
    });
    
    document.getElementById(seccion).style.display = 'block';
    
    if (seccion === 'gestion-reservas') {
        gestionarReservas();
    }
}

// Inicializar panel admin
function inicializarAdmin() {
    cargarDashboard();
    
    document.querySelectorAll('.admin-nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const seccion = this.getAttribute('data-seccion');
            cambiarSeccion(seccion);
        });
    });
}

// Inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarAdmin);
} else {
    inicializarAdmin();
}

// Exportar funciones
window.marcarPedidoEntregado = marcarPedidoEntregado;
window.cambiarEstadoReserva = cambiarEstadoReserva;
window.eliminarReserva = eliminarReserva;
window.cambiarSeccion = cambiarSeccion;