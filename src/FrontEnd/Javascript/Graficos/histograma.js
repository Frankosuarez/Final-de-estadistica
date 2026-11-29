export function renderizarHistograma(canvas, categoria) {

    const ventas = categoria.productos.map(producto => producto.ventas);

    const cantidadIntervalos = Math.ceil(Math.sqrt(ventas.length));

    const minimo = Math.min(...ventas);
    const maximo = Math.max(...ventas);

    const amplitud = (maximo - minimo) / cantidadIntervalos || 1;

    const intervalos = [];

    for (let i = 0; i < cantidadIntervalos; i++) {

        const inicio = minimo + i * amplitud;
        const fin = inicio + amplitud;

        intervalos.push({
            inicio,
            fin,
            frecuencia: 0
        });
    }

    ventas.forEach(venta => {

        let indice = Math.floor((venta - minimo) / amplitud);

        if (indice >= cantidadIntervalos) {
            indice = cantidadIntervalos - 1;
        }

        intervalos[indice].frecuencia++;
    });

    const etiquetas = intervalos.map(intervalo =>
        `${Math.round(intervalo.inicio)} - ${Math.round(intervalo.fin)}`
    );

    const frecuencias = intervalos.map(intervalo => intervalo.frecuencia);

    const graficoExistente = Chart.getChart(canvas);

    if (graficoExistente) {
        graficoExistente.destroy();
    }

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