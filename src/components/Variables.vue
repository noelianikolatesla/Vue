<script setup>
import { ref } from 'vue';
//variables vue
let number = ref(0);
//incrementar el valor de la variable cada segundo
setInterval(() => {
    number.value++;
}, 1000);

let number2 = ref(0);
//crear funcion para que cambie la variable al hacer click
const addOne = () => {
    number2.value++;
};

// directiva v-bind para mostrar el valor de la variable en el template
const message = ref("soy un mensaje de una variable v-bind");

//directiva v-model para mostrar el valor de la variable en el template y permitir editarlo
const message2 = ref("soy un mensaje de una variable v-model");

//dar formato condicional a la variable number2, si es mayor a 5 mostrar un mensaje de alerta
let myCondition = true;

</script>

<template>

    <div class="variables">
        <h1>valor variables</h1>
        <h2>conteo por segundo</h2>
        <p>{{ number }}</p>
        <h2>conteo por click</h2>
        <p @click="addOne">{{ number2 }}</p>
        <h2>mensaje directiva v-bind</h2>
        <input type="text" :value="message">
        <h2>mensaje directiva v-model</h2>
        <input type="text" v-model="message2">
        <h2>formato condicional</h2>
        <p :class="myCondition ? 'yellow' : 'red'">este texto cambia de color segun la condicion</p>
        <h2>condicion de clases</h2>
        <p :class="{highlight: myCondition, red:false}">
            este texto cambia de estilo segun la condicion
        </p>
    </div>
</template>


<style scoped>
.variables {
    text-align: center;
    margin-top: 50px;
    font-size: 2em;
    color: #333;
}
h1 {
    font-size: 2.5em;
    color: #ff7e5f;
}
p {
    font-size: 2em;
    color: #feb47b;
}
input {
  /* Ancho suficiente para frases largas */
  width: 80%; 
  max-width: 600px; 
  
  /* Para que el texto no esté pegado a los bordes */
  padding: 10px 20px;
  
  /* Para que se vea mejor el texto */
  font-size: 1.2rem;
  text-align: center;
  
  /* Centrar el input en la pantalla */
  display: block;
  margin: 20px auto;
  
  /* Estética */
  border: 2px solid #333;
  border-radius: 8px;
}
.yellow {
    color: yellow;
}
.red {
    color: red;
}
.highlight {
    background-color: yellow;
    color: black;
    font-weight: bold;
}
.red-text {
    color: red;
}
</style>