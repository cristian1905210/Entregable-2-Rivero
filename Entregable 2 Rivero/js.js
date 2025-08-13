
function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = parseFloat(precio);
}


let productos = JSON.parse(localStorage.getItem("productos")) || [];

const lista = document.querySelector("#lista");
const totalElemento = document.querySelector("#total");


function mostrarProductos() {
    lista.innerHTML = "";

    const productosValidos = productos.filter(p => p.precio > 0);

    productosValidos.forEach((p) => {
        const li = document.createElement("li");
        li.textContent = `${p.nombre} - $${p.precio.toFixed(2)}`;
        lista.appendChild(li);
    });


    const total = productosValidos.reduce((acum, p) => acum + p.precio, 0);
    totalElemento.textContent = `$${total.toFixed(2)}`;
}

mostrarProductos();

document.querySelector("#agregar").addEventListener("click", () => {
    const nombre = document.querySelector("#nombre").value.trim();
    const precio = document.querySelector("#precio").value.trim();

    if (!nombre || !precio) return;

    const nuevoProducto = new Producto(nombre, precio);
    productos.push(nuevoProducto);

    localStorage.setItem("productos", JSON.stringify(productos));

    document.querySelector("#nombre").value = "";
    document.querySelector("#precio").value = "";

    mostrarProductos();
});

document.querySelector("#btnFiltrarPrecio").addEventListener("click", () => {
    const precioMinimo = parseFloat(document.querySelector("#precioFiltro").value);

    if (isNaN(precioMinimo)) {
        mostrarProductos(); 
        return;
    }

    const productosFiltrados = productos.filter(p => p.precio >= precioMinimo);

    lista.innerHTML = "";
    const total = productosFiltrados.reduce((acum, p) => acum + p.precio, 0);

    productosFiltrados.forEach((p) => {
        const li = document.createElement("li");
        li.textContent = `${p.nombre} - $${p.precio.toFixed(2)}`;
        lista.appendChild(li);
    });

    totalElemento.textContent = `$${total.toFixed(2)}`;
});
