// js/modules/utils.js - FUNCIONES UTILITARIAS

// Mostrar notificación
function mostrarNotificacion(mensaje, tipo = 'exito') {
    // Eliminar notificación existente
    const notificacionExistente = document.querySelector('.notificacion-global');
    if (notificacionExistente) {
        notificacionExistente.remove();
    }
    
    // Crear nueva notificación
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion-global ${tipo}`;
    notificacion.textContent = mensaje;
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;
    
    if (tipo === 'error') {
        notificacion.style.background = 'linear-gradient(135deg, var(--color-fire), #c0392b)';
        notificacion.style.color = 'white';
    } else {
        notificacion.style.background = 'linear-gradient(135deg, var(--color-gold), var(--color-flame))';
        notificacion.style.color = 'var(--color-charcoal)';
    }
    
    document.body.appendChild(notificacion);
    
    // Quitar después de 3 segundos
    setTimeout(() => {
        if (notificacion.parentNode) {
            notificacion.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notificacion.parentNode) {
                    notificacion.parentNode.removeChild(notificacion);
                }
            }, 300);
        }
    }, 3000);
}

// Validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Formatear fecha
function formatearFecha(fecha) {
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
}

// Obtener fecha actual en formato YYYY-MM-DD
function getFechaActual() {
    return new Date().toISOString().split('T')[0];
}

// Cerrar sesión
function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        localStorage.removeItem('usuario');
        localStorage.removeItem('logueado');
        localStorage.removeItem('carrito');
        window.location.href = 'index.html';
    }
}

// Verificar si el usuario está logueado
function estaLogueado() {
    return localStorage.getItem('usuario') !== null;
}

// Obtener usuario actual
function getUsuarioActual() {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
}

// Guardar datos en localStorage con manejo de errores
function guardarEnLocalStorage(clave, datos) {
    try {
        localStorage.setItem(clave, JSON.stringify(datos));
        return true;
    } catch (error) {
        console.error('Error al guardar en localStorage:', error);
        mostrarNotificacion('Error al guardar los datos', 'error');
        return false;
    }
}

// Cargar datos de localStorage con manejo de errores
function cargarDeLocalStorage(clave) {
    try {
        const datos = localStorage.getItem(clave);
        return datos ? JSON.parse(datos) : null;
    } catch (error) {
        console.error('Error al cargar de localStorage:', error);
        return null;
    }
}

// Limpiar mensajes de formulario
function limpiarMensajes() {
    const mensajes = document.querySelectorAll('.mensaje-error, .mensaje-exito, .mensaje-reserva');
    mensajes.forEach(msg => msg.remove());
}

// Toggle elemento
function toggleElemento(id) {
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.style.display = elemento.style.display === 'none' ? 'block' : 'none';
    }
}

// Redireccionar según rol
function redirigirSegunRol(usuario) {
    if (usuario.rol === 'admin') {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'index.html';
    }
}

// Exportar funciones para uso global
window.mostrarNotificacion = mostrarNotificacion;
window.validarEmail = validarEmail;
window.formatearFecha = formatearFecha;
window.getFechaActual = getFechaActual;
window.logout = logout;
window.estaLogueado = estaLogueado;
window.getUsuarioActual = getUsuarioActual;
window.guardarEnLocalStorage = guardarEnLocalStorage;
window.cargarDeLocalStorage = cargarDeLocalStorage;
window.limpiarMensajes = limpiarMensajes;
window.toggleElemento = toggleElemento;
window.redirigirSegunRol = redirigirSegunRol;