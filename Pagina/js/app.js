// js/app.js - ARCHIVO PRINCIPAL DE LA APLICACIÓN

// Cargar todos los módulos necesarios
function cargarModulos() {
    // Los módulos se cargan automáticamente mediante los script tags en HTML
    console.log('Módulos cargados correctamente');
}

// Inicialización global de la aplicación
function inicializarApp() {
    console.log('Inicializando Phoenix Zone App...');
    
    // Verificar si hay usuario logueado y actualizar navegación
    if (typeof actualizarNavegacion === 'function') {
        actualizarNavegacion();
    }
    
    // Inicializar carrito si existe la función
    if (typeof inicializarCarrito === 'function') {
        inicializarCarrito();
    }
    
    // Inicializar reservas si existe la función
    if (typeof inicializarReservas === 'function') {
        inicializarReservas();
    }
    
    console.log('Aplicación inicializada correctamente');
}

// Manejar errores globales
window.addEventListener('error', function(e) {
    console.error('Error global:', e.error);
});

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        cargarModulos();
        inicializarApp();
    });
} else {
    cargarModulos();
    inicializarApp();
}

// Exportar inicialización global
window.inicializarApp = inicializarApp;