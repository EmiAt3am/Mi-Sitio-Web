// Función para cambiar el tema (Claro/Oscuro)
function cambiarTema() {
    document.body.classList.toggle('tema-oscuro');
    
    // Guardar en localStorage
    if (document.body.classList.contains('tema-oscuro')) {
        localStorage.setItem('tema', 'oscuro');
    } else {
        localStorage.setItem('tema', 'claro');
    }
    
    actualizarIcono();
}

// Función para actualizar el icono del botón según el tema
function actualizarIcono() {
    const btnIcon = document.querySelector('#btn-tema i');
    if (!btnIcon) return; 

    if (document.body.classList.contains('tema-oscuro')) {
        btnIcon.classList.remove('fa-moon');
        btnIcon.classList.add('fa-sun');
        btnIcon.style.color = '#FFD1DC'; // Sol pastel
    } else {
        btnIcon.classList.remove('fa-sun');
        btnIcon.classList.add('fa-moon');
        btnIcon.style.color = ''; // Reset color
    }
}


document.addEventListener('DOMContentLoaded', () => {
    // 1. Verificar tema guardado
    const temaGuardado = localStorage.getItem('tema');
    if (temaGuardado === 'oscuro') {
        document.body.classList.add('tema-oscuro');
    }
    actualizarIcono();

    // Logica de validación de formularios Bootstrap
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Inicializar Tooltips de Bootstrap 
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
});