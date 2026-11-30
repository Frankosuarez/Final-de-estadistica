import { generarIntervalos } from "../../../Backend/FuncionesEstadisticas.js";

export function generarTablaDeHistograma(categoria)
{
    const ventas = categoria.productos.map(producto => producto.ventas);

    const intervalos = generarIntervalos(ventas);

    const tabla = document.createElement("table");
    tabla.className = "tabla-de-histograma";

    const cabecera = document.createElement("thead");
    cabecera.className = "cabecera-de-histograma";
    
    const filaDeCabeceras = document.createElement("tr");

    const cabeceraDeIntervalos = document.createElement("th");
    cabeceraDeIntervalos.textContent = "Intervalos de ventas";

    const cabeceraDeFrecuencia = document.createElement("th");
    cabeceraDeFrecuencia.textContent = "Frecuencia";

    filaDeCabeceras.appendChild(cabeceraDeIntervalos);
    filaDeCabeceras.appendChild(cabeceraDeFrecuencia);
    cabecera.appendChild(filaDeCabeceras);
    
    const datos = document.createElement("tbody");
    datos.className = "datos-de-histograma";

    intervalos.forEach(producto => {

        const fila = document.createElement("tr");

        let intervalo = document.createElement("td");
        intervalo.textContent = `${ Math.round( producto.inicio ) } - ${Math.round( producto.fin )}`;

        let frecuencia = document.createElement("td");
        frecuencia.textContent = producto.frecuencia;

        fila.appendChild(intervalo);
        fila.appendChild(frecuencia);
        datos.appendChild(fila);
    })

    tabla.appendChild(cabecera);
    tabla.appendChild(datos);

    return tabla
}