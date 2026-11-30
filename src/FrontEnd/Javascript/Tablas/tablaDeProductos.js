export function listarProductos(categoria, limite)
{
    const contenedor = document.getElementById("datos-de-tabla");
    contenedor.innerHTML = "";

    const cabecera = document.getElementById("cabecera-de-tabla");
    cabecera.innerHTML = "";
    
    const cabeceraProducto = document.createElement("th");
    cabeceraProducto.textContent = "Producto";
    
    const cabeceraPrecio = document.createElement("th");
    cabeceraPrecio.textContent = "Precio";

    const cabeceraVentas = document.createElement("th");
    cabeceraVentas.textContent = "Ventas";

    const cabeceraGanancias = document.createElement("th");
    cabeceraGanancias.textContent = "Ganancia total";

    cabecera.appendChild(cabeceraProducto);
    cabecera.appendChild(cabeceraPrecio);
    cabecera.appendChild(cabeceraVentas);

    cabecera.appendChild(cabeceraGanancias);

    let LIMITE = limite;

    let productos = categoria.productos;

    productos.forEach(producto => {

        if(LIMITE == 14){ return};

        const fila = document.createElement("tr");

        const NombreDeProducto = document.createElement("td");
        const PrecioDeProducto = document.createElement("td");
        const VentasDeProducto = document.createElement("td");

        const gananciaDeProducto = document.createElement("td");

        NombreDeProducto.textContent = producto.nombre;
        PrecioDeProducto.textContent = "$" + producto.precio.toLocaleString("es-AR");
        VentasDeProducto.textContent = producto.ventas;
        
        gananciaDeProducto.textContent = "$" + (producto.precio * producto.ventas).toLocaleString("es-AR");

        fila.appendChild(NombreDeProducto);
        fila.appendChild(PrecioDeProducto);
        fila.appendChild(VentasDeProducto);

        fila.appendChild(gananciaDeProducto);

        contenedor.appendChild(fila);

        LIMITE++;
    })

}
