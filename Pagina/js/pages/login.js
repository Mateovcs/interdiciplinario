// js/pages/login.js - PÁGINA DE LOGIN

// Mostrar formulario de registro
function mostrarRegistro() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('registro-form').style.display = 'block';
    document.querySelector('.form-toggle').style.display = 'none';
}

// Mostrar formulario de login
function mostrarLogin() {
    document.getElementById('registro-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.querySelector('.form-toggle').style.display = 'block';
}

// Manejar login
function manejarLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    const usuario = login(email, password);
    if (usuario) {
        setTimeout(() => {
            redirigirSegunRol(usuario);
        }, 1500);
    }
}

// Manejar registro
function manejarRegistro(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('reg-nombre')?.value.trim();
    const email = document.getElementById('reg-email')?.value.trim();
    const password = document.getElementById('reg-password')?.value;
    const telefono = document.getElementById('reg-telefono')?.value.trim();
    
    if (registrar(nombre, email, password, telefono)) {
        setTimeout(() => {
            mostrarLogin();
        }, 2000);
    }
}

// Verificar si ya está logueado
function verificarSesionActiva() {
    if (estaLogueado() && window.location.pathname.includes('login.html')) {
        const usuario = getUsuarioActual();
        redirigirSegunRol(usuario);
    }
}

// Inicializar página de login
function inicializarLogin() {
    verificarSesionActiva();
    
    // Event listeners
    const loginForm = document.getElementById('login-form');
    const registroForm = document.getElementById('registro-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', manejarLogin);
    }
    
    if (registroForm) {
        registroForm.addEventListener('submit', manejarRegistro);
    }
    
    // Login con Enter
    const inputs = document.querySelectorAll('input[type="email"], input[type="password"]');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                if (loginForm && loginForm.style.display !== 'none') {
                    manejarLogin(e);
                } else if (registroForm && registroForm.style.display !== 'none') {
                    manejarRegistro(e);
                }
            }
        });
    });
}

// Inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarLogin);
} else {
    inicializarLogin();
}

// Exportar funciones para HTML
window.mostrarRegistro = mostrarRegistro;
window.mostrarLogin = mostrarLogin;