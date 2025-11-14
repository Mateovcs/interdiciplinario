// js/modules/auth.js - MÓDULO DE AUTENTICACIÓN

const usuarios = {
    'admin@phoenixzone.com': {
        password: 'admin123',
        nombre: 'Administrador',
        rol: 'admin',
        telefono: '+1 (555) 123-4567'
    },
    'cliente@phoenixzone.com': {
        password: 'cliente123',
        nombre: 'Juan Pérez',
        rol: 'cliente',
        telefono: '+1 (555) 987-6543'
    },
    'mozo@phoenixzone.com': {
        password: 'mozo123',
        nombre: 'María Gómez',
        rol: 'mozo',
        telefono: '+1 (555) 456-7890'
    }
};

// Función de login
function login(email, password) {
    // Validaciones básicas
    if (!email || !password) {
        mostrarNotificacion('Por favor completa todos los campos', 'error');
        return false;
    }
    
    if (!validarEmail(email)) {
        mostrarNotificacion('Por favor ingresa un email válido', 'error');
        return false;
    }
    
    // Verificar credenciales
    if (usuarios[email] && usuarios[email].password === password) {
        // Login exitoso
        const usuario = {
            email: email,
            nombre: usuarios[email].nombre,
            rol: usuarios[email].rol,
            telefono: usuarios[email].telefono,
            fechaRegistro: new Date().toISOString()
        };
        
        // Guardar en localStorage
        guardarEnLocalStorage('usuario', usuario);
        guardarEnLocalStorage('logueado', 'true');
        
        mostrarNotificacion(`¡Bienvenido ${usuario.nombre}!`);
        return usuario;
    } else {
        mostrarNotificacion('Email o contraseña incorrectos', 'error');
        return false;
    }
}

// Función de registro
function registrar(nombre, email, password, telefono = '') {
    if (!nombre || !email || !password) {
        mostrarNotificacion('Por favor completa todos los campos obligatorios', 'error');
        return false;
    }
    
    if (!validarEmail(email)) {
        mostrarNotificacion('Por favor ingresa un email válido', 'error');
        return false;
    }
    
    if (usuarios[email]) {
        mostrarNotificacion('Este email ya está registrado', 'error');
        return false;
    }
    
    if (password.length < 6) {
        mostrarNotificacion('La contraseña debe tener al menos 6 caracteres', 'error');
        return false;
    }
    
    // En un sistema real, aquí se enviaría al backend
    const usuario = {
        nombre: nombre,
        email: email,
        password: password,
        telefono: telefono,
        rol: 'cliente',
        fechaRegistro: new Date().toISOString()
    };
    
    // Simular guardado (en realidad se haría en el backend)
    mostrarNotificacion('¡Registro exitoso! Ahora puedes iniciar sesión');
    return true;
}

// Verificar permisos de admin
function esAdmin() {
    const usuario = getUsuarioActual();
    return usuario && usuario.rol === 'admin';
}

// Verificar permisos de mozo
function esMozo() {
    const usuario = getUsuarioActual();
    return usuario && usuario.rol === 'mozo';
}

// Verificar si puede acceder a una página
function puedeAcceder(pagina) {
    const usuario = getUsuarioActual();
    
    if (!usuario) {
        return pagina === 'login' || pagina === 'index';
    }
    
    if (pagina === 'admin' && !esAdmin()) {
        return false;
    }
    
    return true;
}

// Actualizar navegación según usuario
function actualizarNavegacion() {
    const usuario = getUsuarioActual();
    const loginBtn = document.querySelector('.nav-menu .login-btn');
    
    if (usuario && loginBtn) {
        loginBtn.innerHTML = `
            <a href="perfil.html" class="user-info">
                👤 ${usuario.nombre}
                ${usuario.rol === 'admin' ? ' 👑' : ''}
            </a>
        `;
        loginBtn.classList.add('user-logged-in');
    }
    
    // Si es admin, mostrar link al panel
    if (esAdmin()) {
        const adminLink = document.createElement('li');
        adminLink.innerHTML = '<a href="admin.html">Panel Admin</a>';
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu && !document.querySelector('.nav-menu a[href="admin.html"]')) {
            navMenu.insertBefore(adminLink, loginBtn);
        }
    }
}

// Verificar y redirigir si no tiene permisos
function verificarPermisos(paginaRequerida) {
    if (!puedeAcceder(paginaRequerida)) {
        mostrarNotificacion('No tienes permisos para acceder a esta página', 'error');
        window.location.href = 'index.html';
        return false;
    }
    return true;
}

// Exportar funciones
window.login = login;
window.registrar = registrar;
window.esAdmin = esAdmin;
window.esMozo = esMozo;
window.puedeAcceder = puedeAcceder;
window.actualizarNavegacion = actualizarNavegacion;
window.verificarPermisos = verificarPermisos;