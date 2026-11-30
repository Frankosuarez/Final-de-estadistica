import  Producto  from "../../../Backend/Producto.js"; //cambiar cuando haya servidor
import { cargarTablaDeProductos } from "../init.js";

export function generarFormulario(categoria) 
{
    const contenedor = document.createElement("div");
    contenedor.id = "formulario-contenedor";
    contenedor.className = "formulario-contenedor";

    const boton = document.createElement("button");
    boton.textContent = "+ Agregar producto";
    boton.className = "btn-agregar-producto";

    contenedor.appendChild(boton);

    const modal = document.createElement("div");
    modal.className = "modal-producto";

    const formulario = document.createElement("form");
    formulario.className = "formulario-producto";

    formulario.innerHTML = `
        <h2>Nuevo producto</h2>

        <label for="nombre-producto">Nombre del producto</label>
        <input 
            type="text" 
            id="nombre-producto" 
            placeholder="Ej: Televisor"
            required
        >

        <label for="precio-producto">Precio</label>
        <input 
            type="number" 
            id="precio-producto" 
            placeholder="Ej: 150000"
            min="0.01"
            step="0.01"
            required
        >

        <label for="ventas-producto">Cantidad de ventas</label>
        <input 
            type="number" 
            id="ventas-producto" 
            placeholder="Ej: 25"
            min="0"
            step="1"
            required
        >

        <div class="acciones-formulario">
            <button type="button" class="btn-cancelar">
                Cancelar
            </button>

            <button type="submit" class="btn-crear">
                Crear producto
            </button>
        </div>
    `;

    modal.appendChild(formulario);
    contenedor.appendChild(modal);

    boton.addEventListener("click", () => {
        modal.classList.add("activo");
    });

    formulario.querySelector(".btn-cancelar")
        .addEventListener("click", () => {
            modal.classList.remove("activo");
            formulario.reset();
        });

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = formulario.querySelector("#nombre-producto").value.trim();
        const precio = Number(formulario.querySelector("#precio-producto").value);
        const ventas = Number(formulario.querySelector("#ventas-producto").value);

        if (!nombre || precio <= 0 || ventas < 0 || !Number.isInteger(ventas)) {
            alert("Ingrese datos válidos.");
            return;
        }

        const producto = new Producto(nombre, precio, ventas);

        categoria.agregarProducto(producto);


        formulario.reset();
        modal.classList.remove("activo");
        cargarTablaDeProductos(categoria);
    });

    return contenedor;
}
