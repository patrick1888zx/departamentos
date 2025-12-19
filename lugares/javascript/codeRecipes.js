// Variables de estado
let lugares = null;
let lugarActual = 0;
let totalLugares = 0;

// Mapeo de Elementos del DOM
const dom = {
    cuadricula: document.getElementById('vista-cuadricula'),
    detalle: document.getElementById('vista-detalle'),
    titulo: document.getElementById('titulo-receta'), 
    imagen: document.getElementById('imagen-receta'),
    descripcion: document.getElementById('info-duracion'),
    tipo: document.getElementById('info-porciones'),
    atractivos: document.getElementById('lista-ingredientes'),
    ubicacion: document.getElementById('lista-procedimiento'),
    contenedor: document.getElementById('contenedor-detalle')
};

// Cargar los lugares al iniciar
cargarLugares();

async function cargarLugares() {
    try {
        const respuesta = await fetch('resources/lugares.json');
        if (!respuesta.ok) throw new Error("Archivo no encontrado");
        lugares = await respuesta.json();
    } catch (error) {
        console.warn('Cargando respaldo de Costa Rica...');
        // Datos de ejemplo enfocados en Costa Rica
        lugares = {
            "Parque Nacional Manuel Antonio": {
                "Información General": {
                    "descripcion": "Uno de los parques más bellos del mundo, famoso por sus playas de arena blanca rodeadas de selva tropical y una biodiversidad increíble.",
                    "tipo": "Parque Nacional / Reserva Natural",
                    "region": "Pacífico Central",
                    "altitud": "0 - 160 msnm",
                    "patrimonio_unesco": false
                },
                "Ubicación y Acceso": {
                    "ubicacion_exacta": "Puntarenas, Quepos. Costa Rica.",
                    "como_llegar": "En auto desde San José (3 horas) o mediante buses directos desde la terminal Tracopa.",
                    "boleto_turistico": "Entrada obligatoria comprada exclusivamente en el sitio web de SINAC.",
                    "horario_recomendado": "Abierto de miércoles a lunes de 7:00 AM a 4:00 PM."
                },
                "Atractivos Principales": [
                    "Playa Manuel Antonio: Considerada una de las mejores playas de Centroamérica.",
                    "Punta Catedral: Sendero con miradores espectaculares al océano.",
                    "Avistamiento de fauna: Monos capuchinos, perezosos y tucanes en su hábitat natural.",
                    "Sendero Playa Gema: Un recorrido entre manglares y selva húmeda."
                ],
                "Imagen": "../playa.jpg",
                "color_tema": "#00897b"
            }
        };
    }
    iniciarApp();
}

function iniciarApp() {
    totalLugares = Object.keys(lugares).length;
    mostrarCuadricula();
}

function mostrarCuadricula() {
    dom.cuadricula.innerHTML = '';
    Object.keys(lugares).forEach((nombre, indice) => {
        const lugar = lugares[nombre];
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta mostrar';
        tarjeta.innerHTML = `
            <img src="${lugar.Imagen || '../playa.jpg'}" alt="${nombre}" style="height:180px; width:100%; object-fit:cover;">
            <div class="tarjeta-contenido">
                <h3>${nombre}</h3>
                <div class="tarjeta-info">
                    <span class="tarjeta-tipo">🌳 ${lugar["Información General"]?.tipo || 'Naturaleza'}</span>
                </div>
                <p class="tarjeta-descripcion">${(lugar["Información General"]?.descripcion || '').substring(0, 100)}...</p>
            </div>
        `;
        tarjeta.onclick = () => mostrarDetalle(indice);
        dom.cuadricula.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice) {
    lugarActual = indice;
    actualizarDetalle();
    dom.cuadricula.style.display = 'none';
    dom.detalle.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function actualizarDetalle() {
    const nombre = Object.keys(lugares)[lugarActual];
    const l = lugares[nombre];

    dom.titulo.textContent = nombre;
    dom.imagen.src = l.Imagen || '../playa.jpg';

    // Info Principal
    dom.descripcion.innerHTML = `<strong>📖 Descripción:</strong> ${l["Información General"]?.descripcion}`;
    dom.tipo.innerHTML = `
        <strong>🗺️ Región:</strong> ${l["Información General"]?.region || 'Costa Rica'}<br>
        <strong>🗻 Altitud:</strong> ${l["Información General"]?.altitud || 'Nivel del mar'}
    `;

    // Atractivos
    dom.atractivos.innerHTML = (l["Atractivos Principales"] || [])
        .map(a => `<li style="padding:8px 0; border-bottom:1px solid #eee;">✨ ${a}</li>`).join('');

    // Ubicación
    const u = l["Ubicación y Acceso"];
    dom.ubicacion.innerHTML = `
        <li>📍 <strong>Dirección:</strong> ${u.ubicacion_exacta}</li>
        <li>🚗 <strong>Cómo llegar:</strong> ${u.como_llegar}</li>
        <li>🎫 <strong>Entradas:</strong> ${u.boleto_turistico}</li>
    `;

    // Estética
    dom.contenedor.style.borderLeft = `8px solid ${l.color_tema || '#2e7d32'}`;
    dom.contenedor.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
}

// Navegación
window.volverACuadricula = () => {
    dom.detalle.style.display = 'none';
    dom.cuadricula.style.display = 'grid';
};

window.lugarAnterior = () => {
    lugarActual = (lugarActual - 1 + totalLugares) % totalLugares;
    actualizarDetalle();
};

window.lugarSiguiente = () => {
    lugarActual = (lugarActual + 1) % totalLugares;
    actualizarDetalle();
};