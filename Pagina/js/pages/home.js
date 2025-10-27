// js/pages/home.js - PÁGINA PRINCIPAL

// Mostrar productos en la página principal
// En js/pages/home.js - actualizar la función
function mostrarProductos() {
    const contenedor = document.getElementById('productos-container');
    if (!contenedor) return;

    let html = '';
    
    const productos = [
        { 
            id: 1, 
            nombre: 'Costillas BBQ Phoenix', 
            precio: 22.99, 
            descripcion: 'Costillas asadas lentamente con salsa BBQ secreta', 
            imagen: 'costillas' 
        },
        { 
            id: 2, 
            nombre: 'Pollo al Fuego', 
            precio: 18.99, 
            descripcion: 'Pollo marinado y asado a la parrilla', 
            imagen: 'pollo' 
        },
        { 
            id: 3, 
            nombre: 'Filete Renacimiento', 
            precio: 26.99, 
            descripcion: 'Corte premium con salsa de vino tinto', 
            imagen: 'filete' 
        },
        { 
            id: 4, 
            nombre: 'Alitas del Fénix', 
            precio: 14.99, 
            descripcion: 'Alitas picantes con toque de miel', 
            imagen: 'alitas' 
        },
        { 
            id: 5, 
            nombre: 'Pasta Arrabbiata', 
            precio: 16.99, 
            descripcion: 'Pasta fresca con salsa picante', 
            imagen: 'pasta' 
        },
        { 
            id: 6, 
            nombre: 'Bebida Artesanal', 
            precio: 4.99, 
            descripcion: 'Refresco artesanal o cerveza local', 
            imagen: 'bebida' 
        }
    ];

    productos.forEach(producto => {
        html += `
            <div class="producto-card">
                <div class="producto-imagen ${producto.imagen}"></div>
                <h3>${producto.nombre}</h3>
                <p class="producto-desc">${producto.descripcion}</p>
                <p class="precio">$${producto.precio}</p>
                <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                    Agregar al Carrito
                </button>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Estado del restaurante
function actualizarEstadoRestaurante() {
    const estadoElement = document.getElementById('estado-texto');
    if (estadoElement) {
        const hora = new Date().getHours();
        const estaAbierto = hora >= 12 && hora < 23;
        
        if (estaAbierto) {
            estadoElement.textContent = '🟢 ABIERTO';
            estadoElement.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        } else {
            estadoElement.textContent = '🔴 CERRADO';
            estadoElement.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        }
    }
}

// Navegación suave
function inicializarNavegacionSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Menu móvil
function inicializarMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isVisible = navMenu.style.display === 'flex';
            navMenu.style.display = isVisible ? 'none' : 'flex';
            
            if (window.innerWidth <= 768) {
                if (!isVisible) {
                    navMenu.style.flexDirection = 'column';
                    navMenu.style.position = 'absolute';
                    navMenu.style.top = '100%';
                    navMenu.style.left = '0';
                    navMenu.style.right = '0';
                    navMenu.style.background = 'var(--color-charcoal)';
                    navMenu.style.padding = '1rem';
                }
            }
        });
    }
}

// Inicializar página principal
function inicializarHome() {
    mostrarProductos();
    actualizarEstadoRestaurante();
    inicializarNavegacionSuave();
    inicializarMenuMobile();
    actualizarNavegacion();
    
    // Actualizar estado cada minuto
    setInterval(actualizarEstadoRestaurante, 60000);
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarHome);
} else {
    inicializarHome();
}