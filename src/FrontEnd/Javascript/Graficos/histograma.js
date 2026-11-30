import { generarIntervalos } from "../../../Backend/FuncionesEstadisticas.js";

export function renderizarHistograma(canvas, categoria) {

    // Obtener las ventas de los productos
    const ventas = categoria.productos.map(producto => producto.ventas);

    const intervalos = generarIntervalos(ventas);

    const etiquetas = intervalos.map(intervalo =>
        `${Math.round(intervalo.inicio)} - ${Math.round(intervalo.fin)}`
    );

    const frecuencias = intervalos.map(intervalo => intervalo.frecuencia);

    // Destruir gráfico anterior
    const graficoExistente = Chart.getChart(canvas);

    if (graficoExistente) {
        graficoExistente.destroy();
    }

    // Crear histograma
    return new Chart(canvas, {
        type: "bar",

        data: {
            labels: etiquetas,

            datasets: [{
                label: "Cantidad de productos",
                data: frecuencias,
                backgroundColor: "rgb(20, 193, 20)",
                borderColor: "rgb(27, 212, 10)",
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,

            plugins: {
                title: {
                    display: true,
                    text: `Distribución de ventas - ${categoria.nombre}`
                }
            },

            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Rangos de ventas"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    },
                    title: {
                        display: true,
                        text: "Frecuencia"
                    }
                }
            }
        }
    });
}