// js/pages/profile.js - PÁGINA DE PERFIL

// Cargar perfil
function cargarPerfil() {
    const usuario = getUsuarioActual();
    
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }
    
    // Mostrar información
    document.getElementById('user-name').textContent = usuario.nombre;
    document.getElementById('user-email').textContent = usuario.email;
    document.getElementById('user-phone').textContent = usuario.telefono || 'No especificado';
    document.getElementById('user-role').textContent = usuario.rol === 'admin' ? 'Administrador 👑' : 'Cliente';
    document.getElementById('user-since').textContent = new Date(usuario.fechaRegistro).toLocaleDateString('es-ES');
    
    // Cargar estadísticas
    cargarEstadisticasUsuario();
    cargarReservasUsuario();
    cargarHistorialPedidos();
}

// Cargar estadísticas del usuario
function cargarEstadisticasUsuario() {
    const reservas = cargarDeLocalStorage('reservas') || [];
    const pedidos = cargarDeLocalStorage('pedidos') || [];
    const usuario = getUsuarioActual();
    
    const reservasUsuario = reservas.filter(r => r.telefono === usuario.telefono);
    const pedidosUsuario = pedidos.filter(p => p.cliente === usuario.nombre);
    
    document.getElementById('total-reservas').textContent = reservasUsuario.length;
    document.getElementById('total-pedidos').textContent = pedidosUsuario.length;
    document.getElementById('miembro-desde').textContent = new Date(usuario.fechaRegistro).toLocaleDateString('es-ES');
}

// Cargar reservas del usuario en perfil
function cargarReservasUsuario() {
    const usuario = getUsuarioActual();
    const reservas = cargarDeLocalStorage('reservas') || [];
    const contenedor = document.getElementById('user-reservas');
    
    const reservasUsuario = reservas.filter(r => r.telefono === usuario.telefono).slice(0, 3);
    
    if (reservasUsuario.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No tienes reservas recientes</p>';
        return;
    }
    
    let html = '';
    reservasUsuario.forEach(reserva => {
        html += `
            <div class="reserva-mini-card">
                <div class="reserva-mini-header">
                    <span class="fecha">${new Date(reserva.fecha).toLocaleDateString('es-ES')}</span>
                    <span class="estado ${reserva.estado}">${reserva.estado}</span>
                </div>
                <div class="reserva-mini-info">
                    <span>🕒 ${reserva.hora}</span>
                    <span>👥 ${reserva.personas} personas</span>
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Cargar historial de pedidos
function cargarHistorialPedidos() {
    const pedidos = cargarDeLocalStorage('pedidos') || [];
    const usuario = getUsuarioActual();
    const contenedor = document.getElementById('user-pedidos');
    
    const pedidosUsuario = pedidos.filter(p => p.cliente === usuario.nombre).slice(0, 3);
    
    if (pedidosUsuario.length === 0) {
        contenedor.innerHTML = '<p class="sin-datos">No tienes pedidos recientes</p>';
        return;
    }
    
    let html = '';
    pedidosUsuario.forEach(pedido => {
        html += `
            <div class="pedido-mini-card">
                <div class="pedido-mini-header">
                    <span class="pedido-id">Pedido #${pedido.id.toString().slice(-4)}</span>
                    <span class="estado ${pedido.estado}">${pedido.estado}</span>
                </div>
                <div class="pedido-mini-info">
                    <span>💰 $${pedido.total}</span>
                    <span>📅 ${new Date(pedido.fecha).toLocaleDateString('es-ES')}</span>
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Editar perfil
function editarPerfil() {
    const usuario = getUsuarioActual();
    
    document.getElementById('edit-nombre').value = usuario.nombre;
    document.getElementById('edit-email').value = usuario.email;
    document.getElementById('edit-telefono').value = usuario.telefono || '';
    
    document.getElementById('modal-editar').style.display = 'block';
}

// Guardar cambios del perfil
function guardarPerfil() {
    const nombre = document.getElementById('edit-nombre').value.trim();
    const email = document.getElementById('edit-email').value.trim();
    const telefono = document.getElementById('edit-telefono').value.trim();
    
    if (!nombre || !email) {
        mostrarNotificacion('Por favor completa los campos obligatorios', 'error');
        return;
    }
    
    if (!validarEmail(email)) {
        mostrarNotificacion('Por favor ingresa un email válido', 'error');
        return;
    }
    
    const usuario = getUsuarioActual();
    usuario.nombre = nombre;
    usuario.email = email;
    usuario.telefono = telefono;
    
    guardarEnLocalStorage('usuario', usuario);
    cerrarModal();
    cargarPerfil();
    
    mostrarNotificacion('✅ Perfil actualizado correctamente');
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('modal-editar').style.display = 'none';
}

// Cerrar sesión desde perfil
function cerrarSesion() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        logout();
    }
}

// Inicializar perfil
function inicializarProfile() {
    cargarPerfil();
    
    // Cerrar modal al hacer click fuera
    document.getElementById('modal-editar').addEventListener('click', function(e) {
        if (e.target === this) {
            cerrarModal();
        }
    });
}

// Inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarProfile);
} else {
    inicializarProfile();
}

// Exportar funciones
window.editarPerfil = editarPerfil;
window.guardarPerfil = guardarPerfil;
window.cerrarModal = cerrarModal;
window.cerrarSesion = cerrarSesion;