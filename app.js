const API_URL = 'http://localhost:3000/api';
let marcaActual = '';

// Cargar marcas al iniciar
async function cargarMarcas() {
    const container = document.getElementById('marcasContainer');
    container.innerHTML = `
        <div class="col-12 text-center">
            <div class="spinner-border spinner-border-custom" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2 text-muted">Cargando marcas...</p>
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/marcas`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al cargar marcas');
        }

        container.innerHTML = '';
        data.marcas.forEach(marca => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-3';
            col.innerHTML = `
                <button class="btn marca-btn w-100 py-3" onclick="cargarModelos('${marca}')">
                    <i class="bi bi-car-front-fill"></i><br>
                    ${marca.toUpperCase()}
                </button>
            `;
            container.appendChild(col);
        });
    } catch (error) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger" role="alert">
                    <i class="bi bi-exclamation-triangle-fill"></i>
                    <strong>Error:</strong> ${error.message}
                    <hr>
                    <small>Asegúrate de que el servidor esté corriendo en http://localhost:3000</small>
                </div>
            </div>
        `;
    }
}

// Cargar modelos de una marca
async function cargarModelos(marca) {
    marcaActual = marca;
    const container = document.getElementById('modelosContainer');
    container.innerHTML = `
        <div class="col-12 text-center">
            <div class="spinner-border spinner-border-custom" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2 text-muted">Cargando modelos...</p>
        </div>
    `;

    document.getElementById('marcasSection').classList.add('d-none');
    document.getElementById('modelosSection').classList.remove('d-none');
    document.getElementById('marcaSeleccionada').textContent = marca.toUpperCase();

    try {
        const response = await fetch(`${API_URL}/modelos?marca=${marca}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al cargar modelos');
        }

        container.innerHTML = '';
        data.modelos.forEach(modelo => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-3';
            col.innerHTML = `
                <button class="btn modelo-btn w-100 py-3" onclick="cargarEspecificaciones('${marca}', '${modelo}')">
                    <i class="bi bi-car-front"></i><br>
                    ${modelo}
                </button>
            `;
            container.appendChild(col);
        });
    } catch (error) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger" role="alert">
                    <i class="bi bi-exclamation-triangle-fill"></i>
                    <strong>Error:</strong> ${error.message}
                </div>
            </div>
        `;
    }
}

// Cargar especificaciones de un modelo
async function cargarEspecificaciones(marca, modelo) {
    const container = document.getElementById('especificacionesContainer');
    container.innerHTML = `
        <div class="text-center">
            <div class="spinner-border spinner-border-custom" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2 text-muted">Cargando especificaciones...</p>
        </div>
    `;

    document.getElementById('modelosSection').classList.add('d-none');
    document.getElementById('especificacionesSection').classList.remove('d-none');
    document.getElementById('modeloSeleccionado').textContent = `${marca.toUpperCase()} ${modelo}`;

    try {
        const response = await fetch(`${API_URL}/especificaciones?marca=${marca}&modelo=${modelo}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al cargar especificaciones');
        }

        const specs = data.especificaciones;
        
        const icons = {
            combustible: 'bi-fuel-pump-fill',
            hp: 'bi-lightning-charge-fill',
            traccion: 'bi-gear-wide-connected',
            transmision: 'bi-gear-fill',
            cilindrada: 'bi-wrench-adjustable',
            torque: 'bi-speedometer'
        };

        const labels = {
            combustible: 'Combustible',
            hp: 'Potencia',
            traccion: 'Tracción',
            transmision: 'Transmisión',
            cilindrada: 'Cilindrada',
            torque: 'Torque'
        };

        let html = '<ul class="list-group">';
        for (const [key, value] of Object.entries(specs)) {
            html += `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    <span>
                        <i class="bi ${icons[key]} text-primary"></i>
                        <strong>${labels[key]}:</strong>
                    </span>
                    <span class="badge badge-custom">${value}${key === 'hp' ? ' HP' : ''}</span>
                </li>
            `;
        }
        html += '</ul>';
        
        container.innerHTML = html;
    } catch (error) {
        container.innerHTML = `
            <div class="alert alert-danger" role="alert">
                <i class="bi bi-exclamation-triangle-fill"></i>
                <strong>Error:</strong> ${error.message}
            </div>
        `;
    }
}

// Funciones de navegación
function volverAMarcas() {
    document.getElementById('modelosSection').classList.add('d-none');
    document.getElementById('marcasSection').classList.remove('d-none');
}

function volverAModelos() {
    document.getElementById('especificacionesSection').classList.add('d-none');
    document.getElementById('modelosSection').classList.remove('d-none');
}

// Iniciar la aplicación
cargarMarcas();