const btnEncender = document.querySelector('[data-id="btn-encender"]');//Referencia a boton encender
const btnApagar = document.querySelector('[data-id="btn-apagar"]');//Referencia a boton apagar
const cuadroLuz = document.querySelector('[data-id="cuadro-luz"]');//Referencia a luz

//Evento para Encender
btnEncender.addEventListener('click', function(){
    cuadroLuz.style.backgroundColor = 'yellow'; // Cambia el color del fondo a amarillo
});

//Evento para Apagar
btnApagar.addEventListener('click', function(){
    cuadroLuz.style.backgroundColor = 'black'; //Cambia el color del fondo a negro
});