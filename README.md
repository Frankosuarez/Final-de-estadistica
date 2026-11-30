# Aplicación de Auditoría Estadística para Mayoristas

## 📌 Descripción del proyecto

Aplicación orientada a la gestión, auditoría y análisis estadístico de las ventas de un establecimiento mayorista. Su objetivo es proporcionar herramientas que permitan analizar el rendimiento comercial de los productos y sus respectivas categorías, facilitando la interpretación de los ingresos y la toma de decisiones.

El sistema permite registrar productos, asignarles una categoría y almacenar información correspondiente a su precio y cantidad de unidades vendidas durante un período determinado.

A partir de estos datos, la aplicación realiza distintos análisis estadísticos y representaciones gráficas para estudiar el comportamiento de las ventas.

### Funcionalidades principales

- **Análisis de productos:** visualización de la relación entre los precios y las cantidades vendidas mediante gráficos de dispersión.
- **Estimación de ventas:** utilización de una recta de regresión lineal para estimar la cantidad de ventas de un producto a partir de un precio determinado.
- **Distribución de ventas:** representación de la distribución de las cantidades vendidas mediante histogramas y diagramas de caja y bigotes (Boxplot).
- **Análisis estadístico:** cálculo de medidas de tendencia central, dispersión y correlación para evaluar el comportamiento de los productos de cada categoría.
- **Comparación de categorías:** análisis de la participación de cada categoría en los ingresos totales del establecimiento.
- **Evolución de ingresos:** comparación de los ingresos mensuales para identificar incrementos o disminuciones respecto de períodos anteriores.

---

## ⚙️ Características principales

- Registro y administración de productos, con asignación a sus respectivas categorías.
- Almacenamiento de precios y cantidades vendidas por período.
- Visualización de estadísticas agrupadas por categoría.
- Consulta de los ingresos correspondientes al mes actual y a períodos anteriores.
- Comparación de los ingresos generados por las distintas categorías.
- Análisis de la evolución de los ingresos mediante comparaciones mensuales.
- Generación de representaciones gráficas para facilitar la interpretación de los datos.

---

## 📐 Análisis matemático y estadístico

La aplicación utiliza herramientas estadísticas para analizar las variables registradas y obtener información relevante sobre el comportamiento comercial de los productos.

### 1. Población y variables de estudio

- **Población:** conjunto de productos registrados en el mayorista.
- **Variable X:** precio de venta de cada producto.
- **Variable Y:** cantidad de unidades vendidas durante el período analizado.

También se analizan los ingresos generados por cada producto y categoría.

**Fórmula de ingresos:**

$$
Ingresos = Precio \times Cantidad\ vendida
$$

### 2. Medidas estadísticas

Se implementaron las siguientes funciones en el módulo `FuncionesEstadisticas.js`:

| Medida estadística | Función | Aplicación |
|---|---|---|
| Media | `calcularMedia()` | Calcula el promedio de los valores. |
| Mediana | `calcularMediana()` | Obtiene el valor central de los datos ordenados. |
| Varianza | `calcularVarianza()` | Mide la dispersión de los datos respecto de la media. |
| Desvío estándar | `calcularDesvioEstandar()` | Expresa la dispersión en las mismas unidades que los datos. |
| Coeficiente de variación | `calcularCoeficienteVariacion()` | Mide la dispersión relativa respecto de la media. |
| Covarianza | `calcularCovarianza()` | Mide la variación conjunta entre dos variables. |
| Coeficiente de correlación | `calcularCoeficienteDeCorrelacion()` | Determina la intensidad y dirección de la relación lineal entre dos variables. |

### 3. Funciones y fórmulas matemáticas

Las siguientes expresiones representan los cálculos utilizados en la aplicación. Se considera que N representa la cantidad total de observaciones.

#### 3.1. Media aritmética

**Función:** `calcularMedia(datos)`

Calcula el promedio de un conjunto de valores mediante la suma de todas las observaciones dividida por la cantidad de elementos.

**Fórmula:**

$$
\bar{x} = \frac{\sum_{i=1}^{N} x_i}{N}
$$

#### 3.2. Mediana

**Función:** `calcularMediana(datos)`

Representa el valor central de un conjunto de datos previamente ordenados de menor a mayor.

- Si N es impar, se obtiene el valor central.
- Si N es par, se calcula el promedio de los dos valores centrales.

**Fórmula para N par:**

$$
Me = \frac{x_{N/2} + x_{(N/2)+1}}{2}
$$

#### 3.3. Varianza poblacional

**Función:** `calcularVarianza(datos)`

Mide la dispersión de los valores respecto de la media. Cuanto mayor sea la varianza, mayor será la dispersión de los datos.

**Fórmula:**

$$
\sigma^2 = \frac{\sum_{i=1}^{N} x_i^2}{N} - \bar{x}^2
$$

#### 3.4. Desvío estándar

**Función:** `calcularDesvioEstandar(datos)`

Se obtiene mediante la raíz cuadrada de la varianza. Permite interpretar la dispersión utilizando las mismas unidades de medida que la variable analizada.

**Fórmula:**

$$
\sigma = \sqrt{\sigma^2}
$$

#### 3.5. Coeficiente de variación

**Función:** `calcularCoeficienteVariacion(datos)`

Expresa la dispersión relativa de un conjunto de datos respecto de su media, en términos porcentuales.

**Fórmula:**

$$
CV = \frac{\sigma}{\bar{x}} \times 100
$$

#### 3.6. Covarianza

**Función:** `calcularCovarianza(datosX, datosY)`

Permite analizar cómo varían conjuntamente dos variables. En esta aplicación se utiliza para estudiar la relación entre el precio de los productos y las cantidades vendidas.

**Fórmula:**

$$
Cov(X,Y) = \frac{\sum_{i=1}^{N} x_i y_i}{N} - \bar{x}\bar{y}
$$

**Interpretación:**

- **Covarianza positiva:** ambas variables tienden a aumentar conjuntamente.
- **Covarianza negativa:** cuando una variable aumenta, la otra tiende a disminuir.
- **Covarianza cercana a cero:** no se observa una relación lineal conjunta importante.

#### 3.7. Coeficiente de correlación de Pearson

**Función:** `calcularCoeficienteDeCorrelacion(datosX, datosY)`

Determina la intensidad y dirección de la relación lineal entre dos variables. Su resultado se encuentra entre -1 y 1.

**Fórmula:**

$$
r = \frac{Cov(X,Y)}{\sigma_X \times \sigma_Y}
$$

**Interpretación:**

- **r = 1:** correlación lineal positiva perfecta.
- **r cercano a 1:** correlación positiva fuerte.
- **r cercano a 0:** correlación lineal débil o inexistente.
- **r cercano a -1:** correlación negativa fuerte.
- **r = -1:** correlación lineal negativa perfecta.

#### 3.8. Porcentaje de ganancias por categoría

**Función:** `calcularPorcentajeGanancia(categorias, categoria)`

Calcula qué porcentaje representan las ganancias de una categoría respecto de las ganancias totales del establecimiento.

Primero se obtiene la sumatoria de las ganancias de todas las categorías.

**Fórmula:**

$$
G_T = \sum_{i=1}^{N} G_i
$$

Luego se calcula el porcentaje correspondiente a cada categoría:

$$
P_i = \frac{G_i}{G_T} \times 100
$$

**Donde:**

- $G_T$: ganancias totales.
- $G_i$: ganancias de una categoría.
- $P_i$: porcentaje de participación de la categoría.

#### 3.9. Cuartiles y rango intercuartílico

**Función:** `calcularCuartiles(datos)`

Permite dividir un conjunto de datos ordenados en cuatro partes para analizar su distribución e identificar posibles valores atípicos.

Se calculan los siguientes valores:

- **Q1:** primer cuartil.
- **Q2:** segundo cuartil o mediana.
- **Q3:** tercer cuartil.

El rango intercuartílico representa la amplitud del 50 % central de los datos.

**Fórmula:**

$$
RIC = Q3 - Q1
$$

Para identificar posibles valores atípicos se utilizan los límites:

$$
LI = Q1 - 1.5 \times RIC
$$

$$
LS = Q3 + 1.5 \times RIC
$$

Los valores que se encuentren por debajo del límite inferior o por encima del límite superior se consideran posibles valores atípicos (outliers).

#### 3.10. Regresión lineal

**Función:** `calcularRegresion(datos)`

Calcula los coeficientes de una recta de regresión lineal que representa la tendencia de los datos.

En la aplicación se utiliza para analizar la relación entre el precio de los productos (X) y la cantidad de unidades vendidas (Y).

**Ecuación de la recta:**

$$
y = a + bx
$$

**Donde:**

- $a$: ordenada al origen.
- $b$: pendiente de la recta.
- $x$: precio del producto.
- $y$: cantidad estimada de ventas.

**Cálculo de la pendiente:**

$$
b = \frac{N\sum xy - \sum x \sum y}{N\sum x^2 - (\sum x)^2}
$$

**Cálculo de la ordenada al origen:**

$$
a = \frac{\sum y - b\sum x}{N}
$$

#### 3.11. Estimación de ventas

**Función:** `estimarVentas(puntos, precio)`

Utiliza los coeficientes obtenidos mediante la regresión lineal para estimar la cantidad de unidades que podrían venderse a un precio determinado.

**Fórmula:**

$$
Y_{estimado} = a + b \times X
$$

La estimación permite analizar cómo podría variar la cantidad de ventas al modificar el precio de un producto, según la tendencia lineal observada en los datos.

#### 3.12. Generación de intervalos para el histograma

**Función:** `generarIntervalos(ventas)`

Determina automáticamente la cantidad de intervalos necesarios para representar la distribución de las ventas mediante un histograma.

La cantidad de intervalos se calcula utilizando la raíz cuadrada del número de observaciones.

**Fórmula:**

$$
K = \lceil \sqrt{N} \rceil
$$

**Donde:**

- K: cantidad de intervalos.
- N: cantidad de observaciones.
- $\lceil \ \rceil$: redondeo hacia arriba.

La amplitud de cada intervalo se obtiene mediante:

$$
A = \frac{X_{max} - X_{min}}{K}
$$

Finalmente, se contabiliza la cantidad de observaciones que pertenecen a cada intervalo, obteniendo su frecuencia absoluta.

---

## 📈 Representaciones gráficas

La aplicación cuenta con diferentes representaciones visuales para facilitar la interpretación de los resultados estadísticos.

### 1. Gráfico circular

Permite visualizar la proporción de los ingresos generados por cada categoría respecto del ingreso total del establecimiento.

![Gráfico circular](docs/imagenes/graficoCircular.png)

También permite analizar la participación de las categorías en distintos períodos.

### 2. Gráfico de dispersión y recta de regresión

Representa la relación entre el precio de los productos (X) y la cantidad de unidades vendidas (Y).

![Gráfico de dispersión](docs/imagenes/graficoDeDispersion.png)

Se incorpora una recta de regresión lineal para identificar tendencias y realizar estimaciones de ventas a partir de un precio determinado.

### 3. Diagrama de caja y bigotes (Boxplot)

Representa la distribución de precios de los productos pertenecientes a una categoría.

![Diagrama de caja y bigotes](docs/imagenes/graficoDeCaja.png)

Permite identificar:

- Mediana de los datos.
- Primer y tercer cuartil.
- Rango intercuartílico.
- Valores mínimos y máximos.
- Valores atípicos (outliers).

### 4. Histograma

Representa la distribución de frecuencias de las cantidades vendidas por los productos de una categoría.

![Histograma](docs/imagenes/histograma.png)

Los datos se agrupan automáticamente en intervalos, permitiendo observar la concentración y dispersión de las ventas.

### 5. Gráfico de líneas

Permite comparar los ingresos obtenidos durante distintos meses, identificando variaciones positivas o negativas respecto de períodos anteriores.

![Gráfico de líneas](docs/imagenes/graficoDeLineas.png)

---

## 🛠️ Tecnologías utilizadas

- JavaScript.
- HTML5.
- CSS3.
- Chart.js.

---

## 👨‍💻 Autor

**Franco Suarez**

---

## 📄 Licencia

Este proyecto se distribuye bajo la **Licencia Pública General de GNU, versión 3.0 (GNU GPL v3)**.

Para más información, consultar el archivo `LICENSE` del repositorio.