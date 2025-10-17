// Obtener elementos 
const entradaTarea = document.getElementById('entrada-tarea');
const botonAgregar = document.getElementById('boton-agregar');
const listaTareas = document.getElementById('lista-tareas');
const totalTareas = document.getElementById('total-tareas');

// guardar las tareas
let tareas = [];

//  agregar tarea
function agregarTarea() {
    const texto = entradaTarea.value.trim();
    
    if (texto === '') {
        alert('Escribe una tarea primero');
        return;
    }
    
    // nueva tarea
    const nuevaTarea = {
        id: Date.now(),
        texto: texto,
        completada: false
    };
    
    // Agregar tarea 
    tareas.push(nuevaTarea);
    
    // Limpiar entrada
    entradaTarea.value = '';
    
    // Mostrar tareas
    mostrarTareas();
    actualizarContador();
}

//  mostrar tareas
function mostrarTareas() {
    // Limpiar lista
    listaTareas.innerHTML = '';
    
    // Crear elemento por cada tarea
    tareas.forEach(tarea => {
        const elemento = document.createElement('li');
        elemento.className = 'tarea';
        
        if (tarea.completada) {
            elemento.classList.add('completada');
        }
        
        elemento.innerHTML = `
            <input type="checkbox" ${tarea.completada ? 'checked' : ''}>
            <span class="texto-tarea">${tarea.texto}</span>
            <button class="boton-eliminar">X</button>
        `;
        
        listaTareas.appendChild(elemento);
        
        // Agregar eventos
        const checkbox = elemento.querySelector('input');
        const botonEliminar = elemento.querySelector('.boton-eliminar');
        
        checkbox.addEventListener('change', () => {
            tarea.completada = checkbox.checked;
            mostrarTareas();
            actualizarContador();
        });
        
        botonEliminar.addEventListener('click', () => {
            eliminarTarea(tarea.id);
        });
    });
}

// eliminar tarea
function eliminarTarea(id) {
    tareas = tareas.filter(tarea => tarea.id !== id);
    mostrarTareas();
    actualizarContador();
}

// actualizar contador
function actualizarContador() {
    totalTareas.textContent = tareas.length;
}

// Eventos
botonAgregar.addEventListener('click', agregarTarea);

entradaTarea.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});

actualizarContador();