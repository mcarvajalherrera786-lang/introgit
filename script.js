// Coordenadas aproximadas de Tayrona, Kennedy, Bogotá
const coordenadas = [4.6305, -74.1585];

// Crear el mapa
const map = L.map("map").setView(coordenadas, 15);

// Cargar los mapas de OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Agregar marcador
L.marker(coordenadas)
    .addTo(map)
    .bindPopup(`
        <strong>Barrio Tayrona</strong><br>
        Kennedy, Bogotá
    `)
    .openPopup();