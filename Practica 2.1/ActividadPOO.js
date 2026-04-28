// 1. Cargar datos de LocalStorage al iniciar (o arreglo vacío si no hay nada)
// [cite: 36, 77]
let agenda = JSON.parse(localStorage.getItem("agenda")) || [];

const form = document.getElementById('contacto-form');
const listaDiv = document.getElementById('lista-contactos');
const inputBuscar = document.getElementById('buscar');
const campoBusqueda = document.getElementById('campo-busqueda');
const btnCampoBusqueda = document.getElementById('btn-campo-busqueda');

// 2. Función para guardar o editar un contacto
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Crear Objeto Literal con los datos del contacto [cite: 16, 47, 48]
    const contacto = {
        nombre: document.getElementById('nombre').value,
        direccion: document.getElementById('direccion').value,
        telefono: document.getElementById('telefono').value,
        correo: document.getElementById('correo').value,
        urlFoto: document.getElementById('urlFoto').value
    };

    const editIndex = document.getElementById('edit-index').value;

    if (editIndex === "") {
        // Agregar nuevo [cite: 29, 57]
        agenda.push(contacto);
    } else {
        // Editar existente [cite: 59, 60]
        agenda[editIndex] = contacto;
        document.getElementById('edit-index').value = "";
    }

    actualizarLocalStorage();
    form.reset();
    renderizarAgenda();
});

// 3. Función para guardar en LocalStorage [cite: 34, 75]
function actualizarLocalStorage() {
    // Reto 1: Ordenar alfabéticamente antes de guardar 
    agenda.sort((a, b) => a.nombre.localeCompare(b.nombre));
    localStorage.setItem("agenda", JSON.stringify(agenda));
}

// 4. Función para mostrar los contactos (Render) [cite: 71, 72, 83]
function renderizarAgenda(filtro = "") {
    listaDiv.innerHTML = "";

    agenda.forEach((contacto, index) => {
        // Buscador por cualquier campo [cite: 65, 66]
        const coincide = Object.values(contacto).some(val => 
            val.toLowerCase().includes(filtro.toLowerCase())
        );

        if (coincide) {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${contacto.urlFoto}" alt="Foto de ${contacto.nombre}">
                <h3>${contacto.nombre}</h3>
                <p>${contacto.direccion}</p>
                <p>${contacto.telefono}</p>
                <p>${contacto.correo}</p>
                <button class="btn-editar" onclick="prepararEdicion(${index})">Editar</button>
                <button class="btn-eliminar" onclick="eliminarContacto(${index})">Eliminar</button>
            `;
            listaDiv.appendChild(card);
        }
    });
}

// 5. Eliminar contacto [cite: 61, 62]
window.eliminarContacto = (index) => {
    if (confirm("¿Seguro que quieres eliminar este contacto?")) {
        agenda.splice(index, 1);
        actualizarLocalStorage();
        renderizarAgenda();
    }
};

// 6. Preparar edición (Cargar datos al formulario)
window.prepararEdicion = (index) => {
    const c = agenda[index];
    document.getElementById('nombre').value = c.nombre;
    document.getElementById('direccion').value = c.direccion;
    document.getElementById('telefono').value = c.telefono;
    document.getElementById('correo').value = c.correo;
    document.getElementById('urlFoto').value = c.urlFoto;
    document.getElementById('edit-index').value = index;
    document.getElementById('btn-guardar').innerText = "Actualizar Cambios";
};

// 7. Evento para el buscador [cite: 63, 64]
inputBuscar.addEventListener('input', (e) => {
    renderizarAgenda(e.target.value);
});

// 8. Función para limpiar toda la agenda
const btnLimpiar = document.getElementById('btn-limpiar');

btnLimpiar.addEventListener('click', () => {
    if (confirm("¿Estás seguro de que deseas borrar TODOS los contactos? Esta acción no se puede deshacer.")) {
        agenda = []; // Vaciar el arreglo
        localStorage.removeItem("agenda"); // Eliminar del localStorage
        renderizarAgenda(); // Refrescar la vista
        alert("Agenda vaciada con éxito.");
    }
});

// Carga inicial
renderizarAgenda();

// Función para actualizar la lista filtrada
function actualizarListaFiltrada() {
    const texto = inputBuscar.value.trim().toLowerCase();
    const campo = campoBusqueda.value;
    const listaFiltrada = agenda.filter(contacto => {
        if (!texto) return true;
        return (contacto[campo] || '').toLowerCase().includes(texto);
    });
    renderizarContactos(listaFiltrada);
}

btnCampoBusqueda.addEventListener('click', () => {
    alert('Buscar por: ' + campoBusqueda.value);
});