// 1. Clase Base (Paso 1 del PDF)
class Usuario {
    constructor(nombre, edad, correo) {
        this.nombre = nombre;
        this.edad = edad; // Corregido: se agregó el signo '=' faltante en el PDF
        this.correo = correo;
    }

    mostrarInformacion() {
        // Corregido: sintaxis de Template Literals (backticks)
        return `Nombre: ${this.nombre}, Edad: ${this.edad}, Correo: ${this.correo}`;
    }
}

// 2. Clase de Gestión (Paso 2 del PDF)
class GestionUsuarios {
    constructor() {
        this.usuarios = []; // Corregido: inicialización del arreglo
    }

    agregarUsuario(nombre, edad, correo) {
        const nuevoUsuario = new Usuario(nombre, edad, correo);
        this.usuarios.push(nuevoUsuario);
    }

    mostrarUsuarios() {
        return this.usuarios.map(u => u.mostrarInformacion());
    }

    eliminarUsuario(nombre) {
        // Implementación del Paso 3 (Eliminar)
        this.usuarios = this.usuarios.filter(u => u.nombre.toLowerCase() !== nombre.toLowerCase());
    }

    // --- RETOS ADICIONALES ---
    buscarUsuario(nombre) {
        return this.usuarios.find(u => u.nombre.toLowerCase() === nombre.toLowerCase());
    }

    filtrarUsuarios(termino) {
        return this.usuarios.filter(u => u.nombre.toLowerCase().includes(termino.toLowerCase()));
    }

    // Nuevo método para editar usuario por índice
    editarUsuario(index, nombre, edad, correo) {
        if (this.usuarios[index]) {
            this.usuarios[index].nombre = nombre;
            this.usuarios[index].edad = edad;
            this.usuarios[index].correo = correo;
        }
    }
}

// INSTANCIA GLOBAL
const sistema = new GestionUsuarios();

// --- FUNCIONES QUE CONECTAN CON EL HTML ---
const divLista = document.getElementById('listaUsuarios');

function controladorAgregar() {
    const n = document.getElementById('nombre').value;
    const e = document.getElementById('edad').value;
    const c = document.getElementById('correo').value;

    if (n && e && c) {
        sistema.agregarUsuario(n, e, c);
        alert(`Usuario ${n} registrado.`);
        limpiarCampos();
    } else {
        alert("Llena todos los campos.");
    }
}

function controladorMostrar() {
    const lista = sistema.mostrarUsuarios();
    divLista.innerHTML = lista.length > 0 ? 
        lista.map((inf, index) => `<div class="user-item">${inf} <button onclick="controladorEditar(${index})">Editar</button></div>`).join('') : 
        "<p>No hay usuarios.</p>";
}

function controladorEliminar() {
    const nombre = document.getElementById('busqueda').value;
    sistema.eliminarUsuario(nombre);
    controladorMostrar();
}

function controladorBuscar() {
    const nombre = document.getElementById('busqueda').value;
    const encontrado = sistema.buscarUsuario(nombre);
    divLista.innerHTML = encontrado ? 
        `<div class="user-item" style="border: 2px solid green">${encontrado.mostrarInformacion()}</div>` : 
        "<p>No se encontró el usuario.</p>";
}

function controladorFiltrar() {
    const termino = document.getElementById('busqueda').value;
    const filtrados = sistema.filtrarUsuarios(termino);
    divLista.innerHTML = filtrados.map(u => `<div class="user-item">${u.mostrarInformacion()}</div>`).join('');
}

function limpiarCampos() {
    document.getElementById('nombre').value = '';
    document.getElementById('edad').value = '';
    document.getElementById('correo').value = '';
}

function controladorEditar(index) {
    const usuario = sistema.usuarios[index];
    const modal = document.createElement('div');
    modal.id = 'editModal';
    modal.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center;">
            <div style="background: white; padding: 20px; border-radius: 5px;">
                <h3>Editar Usuario</h3>
                <label>Nombre:</label><br>
                <input id="editNombre" value="${usuario.nombre}"><br>
                <label>Edad:</label><br>
                <input id="editEdad" value="${usuario.edad}"><br>
                <label>Correo:</label><br>
                <input id="editCorreo" value="${usuario.correo}"><br>
                <button onclick="guardarEdicion(${index})">Guardar</button>
                <button onclick="cerrarModal()">Cancelar</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function guardarEdicion(index) {
    const n = document.getElementById('editNombre').value;
    const e = document.getElementById('editEdad').value;
    const c = document.getElementById('editCorreo').value;
    if (n && e && c) {
        sistema.editarUsuario(index, n, e, c);
        cerrarModal();
        controladorMostrar();
    } else {
        alert("Llena todos los campos.");
    }
}

function cerrarModal() {
    const modal = document.getElementById('editModal');
    if (modal) modal.remove();
}