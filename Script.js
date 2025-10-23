document.addEventListener('DOMContentLoaded', () => {
  const btnConvertir = document.querySelector('.btn-primary');
  const inputTemperatura = document.getElementById('ValTemperatura');
  const inputResultado = document.getElementById('ValNuevaTemperatura');

  btnConvertir.addEventListener('click', () => {
    const valorInput = inputTemperatura.value.trim();
    const temperatura = parseFloat(valorInput);
    console.log("Temperatura ingresada:", valorInput);

    if (isNaN(temperatura)) {
      alert("Por favor ingresa un número válido.");
      console.warn("Entrada inválida: no es un número.");
      return;
    }

    // Escala inicial
    let escalaInicial = null;
    if (document.getElementById('checkinicialCelcius').checked) escalaInicial = 'C';
    else if (document.getElementById('checkinicialFarenheit').checked) escalaInicial = 'F';
    else if (document.getElementById('checkinicialKelvin').checked) escalaInicial = 'K';

    // Escala final
    let escalaFinal = null;
    if (document.getElementById('checkfinalCelcius').checked) escalaFinal = 'C';
    else if (document.getElementById('checkfinalFarenheit').checked) escalaFinal = 'F';
    else if (document.getElementById('checkfinalKelvin').checked) escalaFinal = 'K';

    console.log("Escala inicial seleccionada:", escalaInicial);
    console.log("Escala final seleccionada:", escalaFinal);

    if (!escalaInicial || !escalaFinal) {
      alert("Selecciona una escala inicial y una escala final.");
      console.warn("Faltan escalas seleccionadas.");
      return;
    }

    if (escalaInicial === escalaFinal) {
      alert("Las escalas deben ser diferentes para convertir.");
      console.warn("Escalas iguales, no se puede convertir.");
      return;
    }

    const convertir = (temp, de, a) => {
      let resultado = temp;

      // Convertir a Celsius
      if (de === 'F') resultado = (temp - 32) * 5 / 9;
      else if (de === 'K') resultado = temp - 273.15;

      // Convertir desde Celsius
      if (a === 'F') resultado = (resultado * 9 / 5) + 32;
      else if (a === 'K') resultado = resultado + 273.15;

      return resultado;
    };

    const nuevaTemp = convertir(temperatura, escalaInicial, escalaFinal);
    inputResultado.value = nuevaTemp.toFixed(2);

    // Impresiones de pantalla
    console.log(`Conversión realizada correctamente:`);
    console.log(`De ${temperatura}°${escalaInicial} a ${nuevaTemp.toFixed(2)}°${escalaFinal}`);
  });
});