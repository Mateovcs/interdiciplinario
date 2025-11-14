// js/modules/reservas.js - MÓDULO DE RESERVAS

let reservas = cargarDeLocalStorage('reservas') || [];

// Manejar reserva
function manejarReserva(event) {
    if (event) event.preventDefault();
    
    const nombre = document.getElementById('nombre')?.value.trim();
    const telefono = document.getElementById('telefono')?.value.trim();
    const fecha = document.getElementById('fecha')?.value;
    const hora = document.getElementById('hora')?.value;
    const personas = document.getElementById('personas')?.value;
    
    // Validaciones
    if (!nombre || !telefono || !fecha || !hora || !personas) {
        mostrarMensajeReserva('Por favor completa todos los campos', 'error');
        return false;
    }
    
    // Validar fecha
    const fechaReserva = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    if (fechaReserva < hoy) {
        mostrarMensajeReserva('No puedes reservar para fechas pasadas', 'error');
        return false;
    }
    
    // Validar horario
    const horaReserva = parseInt(hora.split(':')[0]);
    if (horaReserva < 12 || horaReserva > 23) {
        mostrarMensajeReserva('Nuestro horario es de 12:00 a 23:00', 'error');
        return false;
    }
    
    // Crear reserva
    const reserva = {
        id: Date.now(),
        nombre: nombre,
        telefono: telefono,
        fecha: fecha,
        hora: hora,
        personas: parseInt(personas),
        estado: 'confirmada',
        fechaCreacion: new Date().toISOString()
    };
    
    // Agregar a reservas
    reservas.push(reserva);
    guardarEnLocalStorage('reservas', reservas);
    
    // Mostrar confirmación
    mostrarMensajeReserva(`¡Reserva confirmada! Te esperamos el ${formatearFecha(fecha)} a las ${hora}`, 'exito');
    
    // Limpiar formulario
    const form = document.getElementById('reservationForm');
    if (form) form.reset();
    
    return true;
}

// Mostrar mensaje de reserva
function mostrarMensajeReserva(mensaje, tipo) {
    limpiarMensajes();
    
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = `mensaje-reserva ${tipo}`;
    mensajeDiv.textContent = mensaje;
    
    const form = document.getElementById('reservationForm');
    if (form) {
        form.parentNode.insertBefore(mensajeDiv, form);
        
        // Auto-eliminar después de 5 segundos
        setTimeout(() => {
            if (mensajeDiv.parentNode) {
                mensajeDiv.remove();
            }
        }, 5000);
    }
}

// Cargar reservas del usuario
function cargarReservasUsuario() {
    const usuario = getUsuarioActual();
    const contenedor = document.getElementById('reservas-usuario');
    
    if (!contenedor) return;
    
    if (!usuario) {
        contenedor.innerHTML = `
            <div class="no-reservas">
                <h3>💡 Inicia sesión para ver tus reservas</h3>
                <p>Necesitas estar logueado para gestionar tus reservas</p>
                <a href="login.html" class="cta-button">Iniciar Sesión</a>
            </div>
        `;
        return;
    }
    
    // Filtrar reservas por teléfono
    const reservasUsuario = reservas.filter(r => r.telefono === usuario.telefono);
    
    if (reservasUsuario.length === 0) {
        contenedor.innerHTML = `
            <div class="no-reservas">
                <h3>📅 No tienes reservas</h3>
                <p>¡Haz tu primera reserva en Phoenix Zone!</p>
                <a href="index.html#reservas" class="cta-button">Hacer Reserva</a>
            </div>
        `;
        return;
    }
    
    // Mostrar reservas
    let html = '<div class="reservas-lista">';
    
    reservasUsuario.forEach(reserva => {
        html += `
            <div class="reserva-card">
                <div class="reserva-header">
                    <h4>Reserva #${reserva.id.toString().slice(-4)}</h4>
                    <span class="estado ${reserva.estado}">${reserva.estado.toUpperCase()}</span>
                </div>
                <div class="reserva-info">
                    <p><strong>📅 Fecha:</strong> ${formatearFecha(reserva.fecha)}</p>
                    <p><strong>⏰ Hora:</strong> ${reserva.hora}</p>
                    <p><strong>👥 Personas:</strong> ${reserva.personas}</p>
                    <p><strong>📞 Teléfono:</strong> ${reserva.telefono}</p>
                </div>
                <div class="reserva-actions">
                    <button onclick="cancelarReserva(${reserva.id})" class="btn-cancelar">Cancelar Reserva</button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    contenedor.innerHTML = html;
}

// Cancelar reserva
function cancelarReserva(id) {
    if (confirm('¿Estás seguro de que quieres cancelar esta reserva?')) {
        reservas = reservas.filter(r => r.id !== id);
        guardarEnLocalStorage('reservas', reservas);
        cargarReservasUsuario();
        mostrarNotificacion('Reserva cancelada exitosamente');
    }
}

// Cargar reservas para admin
function cargarTodasLasReservas() {
    return reservas;
}

// Inicializar reservas
function inicializarReservas() {
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', manejarReserva);
        
        // Establecer fecha mínima como hoy
        const fechaInput = document.getElementById('fecha');
        if (fechaInput) {
            fechaInput.min = getFechaActual();
        }
    }
    
    cargarReservasUsuario();
}

// Exportar funciones
window.manejarReserva = manejarReserva;
window.cargarReservasUsuario = cargarReservasUsuario;
window.cancelarReserva = cancelarReserva;
window.cargarTodasLasReservas = cargarTodasLasReservas;
window.inicializarReservas = inicializarReservas;