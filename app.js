// 1. LOS DATOS (Nuestra "Base de Datos" según Hernandez)
// Agregué un par de productos extra para probar bien los filtros
const inventario = [
    { nombre: "Monitor 4K", categoria: "Electrónica", precio: 400 },
    { nombre: "Silla de Oficina", categoria: "Muebles", precio: 150 },
    { nombre: "Teclado Mecánico", categoria: "Electrónica", precio: 100 },
    { nombre: "Mouse Inalámbrico", categoria: "Electrónica", precio: 50 },
    { nombre: "Cable HDMI (Defectuoso)", categoria: "Electrónica", precio: 0 } // Este no debe pasar el filtro
];

// 2. LA LÓGICA DE NEGOCIO (Pipeline funcional ES6+)
// Filtramos: Solo Electrónica y que el precio sea mayor a 0
const productosValidos = inventario.filter(producto =>
    producto.categoria === "Electrónica" && producto.precio > 0
);

// Mapeamos: Aplicamos el 10% de descuento creando un nuevo objeto
const productosConDescuento = productosValidos.map(producto => ({
    ...producto, // Spread operator: copia las propiedades originales (nombre, categoria)
    precioFinal: producto.precio * 0.9
}));

// Reducimos: Sumamos todos los precios finales
const sumaTotal = productosConDescuento.reduce((acumulador, producto) =>
    acumulador + producto.precioFinal, 0
);

// 3. LA INTERFAZ (Manipulación del DOM)
// Capturamos los contenedores que creamos en el HTML
const listaContenedor = document.getElementById("lista-productos");
const totalContenedor = document.getElementById("resultado-suma");

// Limpiamos la lista por si acaso (buena práctica)
listaContenedor.innerHTML = "";

// Iteramos sobre los productos con descuento para crear el HTML dinámico
productosConDescuento.forEach(producto => {
    // Usamos Template Literals (ES6+) para inyectar variables
    listaContenedor.innerHTML += `
        <div class="producto-row">
            <span>
                ${producto.nombre} 
                <small style="color: #94a3b8; font-size: 0.8em;">(Base: $${producto.precio})</small>
            </span>
            <strong>$${producto.precioFinal.toFixed(2)}</strong>
        </div>
    `;
});

// Inyectamos el total final formateado a 2 decimales
totalContenedor.innerText = `$${sumaTotal.toFixed(2)}`;