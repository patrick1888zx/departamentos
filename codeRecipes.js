// ================== VARIABLES GLOBALES ==================
let hoteles = null;
let hotelActual = 0;
let totalHoteles = 0;

// ELEMENTOS DEL DOM
const vistaCuadricula = document.getElementById('vista-cuadricula');
const vistaDetalle = document.getElementById('vista-detalle');
const tituloHotel = document.getElementById('titulo-hotel');
const imagenHotel = document.getElementById('imagen-hotel');
const descripcionHotel = document.getElementById('descripcion-hotel');
const infoHotel = document.getElementById('info-hotel');
const listaServicios = document.getElementById('lista-servicios');
const contenedorDetalle = document.getElementById('contenedor-detalle');

// ================== DATOS DE HOTELES ==================
hoteles = [
    {
        nombre: "Palacio del Inka – Luxury Collection",
        descripcion: "Majestuoso hotel construido sobre un palacio inca del siglo XV, frente al Coricancha. Ideal para viajeros que buscan historia y lujo.",
        categoria: "Lujo - 5 Estrellas",
        ubicacion: "Plazoleta Santo Domingo, frente al Coricancha",
        servicios: ["Piscina climatizada interior","Spa Willka","Restaurante Novoandino","Tours culturales privados","Salones para eventos"],
        imagen: "https://cache.marriott.com/content/dam/marriott-renditions/CUZLC/cuzlc-courtyard-4894-hor-wide.jpg",
        color: "#DAA520"
    },
    {
        nombre: "Aranwa Cusco Boutique Hotel",
        descripcion: "Hotel boutique de lujo en una casona colonial del siglo XVI, con suites que incluyen jacuzzi, chimenea y una importante colección de arte virreinal.",
        categoria: "Boutique - 5 Estrellas",
        ubicacion: "Calle San Juan de Dios, a 1 cuadra de la Plaza de Armas",
        servicios: ["Suites con jacuzzi","Spa con piscina climatizada","Galería de arte colonial","Bar en patio central","Servicio personalizado"],
        imagen: "https://media-cdn.tripadvisor.com/media/photo-s/22/04/a3/d2/aranwa-paracas-resort.jpg",
        color: "#B8860B"
    },
    {
        nombre: "Casa Andina Premium Cusco",
        descripcion: "Hotel 4 estrellas en una casona colonial del siglo XVI, ideal para quienes buscan comodidad, historia y excelente ubicación.",
        categoria: "Primera - 4 Estrellas",
        ubicacion: "Limacpampa Chico, Centro Histórico",
        servicios: ["Patios coloniales","Restaurante peruano","Bar con terraza","WiFi gratuito","Sala de lectura"],
        imagen: "https://cucharadepalorestaurant.com/media/wp-content/uploads/2017/02/20160411-9440-HDR.jpg",
        color: "#556B2F"
    }
];

// ================== INICIAR APP ==================
totalHoteles = hoteles.length;
mostrarCuadricula();

// ================== FUNCIONES ==================

function mostrarCuadricula(){
    vistaCuadricula.innerHTML = '';
    hoteles.forEach((hotel, indice)=>{
        // TARJETA
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta mostrar';

        // IMAGEN
        const img = document.createElement('img');
        img.src = hotel.imagen;
        img.alt = hotel.nombre;

        // CONTENIDO
        const contenido = document.createElement('div');
        contenido.className = 'tarjeta-contenido';

        const titulo = document.createElement('h3');
        titulo.textContent = hotel.nombre;

        const info = document.createElement('div');
        info.innerHTML = `📂 ${hotel.categoria} <br> 📍 ${hotel.ubicacion}`;

        const descripcion = document.createElement('p');
        descripcion.textContent = hotel.descripcion;

        // CLIC PARA DETALLE
        tarjeta.onclick = ()=>{mostrarDetalle(indice);};

        contenido.appendChild(titulo);
        contenido.appendChild(info);
        contenido.appendChild(descripcion);

        tarjeta.appendChild(img);
        tarjeta.appendChild(contenido);

        vistaCuadricula.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice){
    hotelActual = indice;
    actualizarDetalle();

    vistaCuadricula.style.display = 'none';
    vistaDetalle.style.display = 'block';
    contenedorDetalle.classList.add('mostrar');

    window.scrollTo(0,0);
}

function volverACuadricula(){
    vistaDetalle.style.display = 'none';
    vistaCuadricula.style.display = 'grid';
}

function hotelAnterior(){
    hotelActual--;
    if(hotelActual < 0) hotelActual = totalHoteles-1;
    actualizarDetalle();
    window.scrollTo(0,0);
}

function hotelSiguiente(){
    hotelActual++;
    if(hotelActual >= totalHoteles) hotelActual = 0;
    actualizarDetalle();
    window.scrollTo(0,0);
}

function actualizarDetalle(){
    const hotel = hoteles[hotelActual];

    // TITULO
    tituloHotel.textContent = hotel.nombre;

    // IMAGEN
    imagenHotel.src = hotel.imagen;
    imagenHotel.alt = hotel.nombre;

    // DESCRIPCIÓN
    descripcionHotel.textContent = hotel.descripcion;

    // INFO
    infoHotel.innerHTML = `<li>📂 ${hotel.categoria}</li><li>📍 ${hotel.ubicacion}</li>`;

    // SERVICIOS
    listaServicios.innerHTML = '';
    hotel.servicios.forEach(serv=>{
        const li = document.createElement('li');
        li.textContent = serv;
        listaServicios.appendChild(li);
    });

    // COLOR lateral
    if(hotel.color){
        contenedorDetalle.style.borderLeft = `5px solid ${hotel.color}`;
    }
}
