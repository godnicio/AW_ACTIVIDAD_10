
class Convertidor {
  constructor(c, m) {

    this.cantidad = c;
    this.moneda = m;
    this.tasas = {usd: 0.055, eur: 0.051, gbp: 0.044, jpy: 8.12}; //Creamos un arreglo que guarde el valor actual de las monedas
    this.simbolos = {usd: "$", eur: "€", gbp: "£",  jpy: "¥"}; //Creamos un arreglo que guarde el simbolo de la monedas
  }

  // Método para calcular la conversión
  calcularConversion() {
    const tasa = this.tasas[this.moneda]; //Tasa va a tomar el valor segun la moneda que se selcciono en el select
    const resultado = this.cantidad * tasa;
    return resultado.toFixed(2);
  }

  // Método para generar el resumen
  generarResumen() {
    const conversion = this.calcularConversion(); //Llamamos el método y guardamos su valor en la variable
    const simbolo = this.simbolos[this.moneda];

    return `Cantidad ingresada: ${this.cantidad.toFixed(2)} MXN<br>
            Moneda a convertir: ${this.moneda.toUpperCase()}<br>
            Conversión: <strong>${simbolo}${conversion}</strong>`; //Imprimimos lo que nos retorna el método
  }
}

// Escuchador del formulario
document.getElementById("forma").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita recargar

  // Obtener datos del formulario
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const moneda = document.getElementById("moneda").value;

  // Crear el objeto (instancia de la clase)
  const objConvertidor = new Convertidor(cantidad, moneda);

  // Mostrar resultado en el DOM
  document.getElementById("resumen").innerHTML = objConvertidor.generarResumen();
});


//****************************************************Calculadora IMC **********************************************/
class IMC {
  constructor(p, a) {
    this.peso = p;
    this.altura = a / 100; // Dividimos entre 100 para convertir a metros
  }

  calcularIMC() {
    const imc = this.peso / (this.altura * this.altura); //calculamos el imc
    return imc.toFixed(1);
  }

  obtenerCategoria() {
    const imc = this.calcularIMC(); //Llamamos el método y guardamos su valor en la variable (imc)

    //Evaluamos con condicionales el peso y retornamos un objeto con el peso
    if (imc < 18.5)
       return {categoria: "Bajo peso"};
    if (imc < 25) 
      return {categoria: "Normal"};
    if (imc < 30) 
      return {categoria: "Sobrepeso"};
    if (imc > 30) 
      return {categoria: "Obesidad"};
  }

  generarResumen2() {

    const resultado = this.calcularIMC();
    const categoria = this.obtenerCategoria();

    return `IMC calculado: <strong>${resultado}</strong><br>
            Categoría: <strong>${categoria.categoria}</strong>`; //obtenemos la propiedad "categoria" del objeto que invocamos
  }
}
  
// Escuchador del formulario
document.getElementById("forma").addEventListener("submit", function(e) {
  e.preventDefault();

  // Obtener datos del formulario
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  // Crear el objeto (instancia de la clase)
  const objIMC = new IMC(peso, altura);

  // Mostrar resultado en el DOM
  document.getElementById("resumen").innerHTML = objIMC.generarResumen2();
});