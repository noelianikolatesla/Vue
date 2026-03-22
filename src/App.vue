<script setup>
import { ref, computed, watch, watchEffect } from 'vue'; // Añade watch aquíimport Navigator from './components/Navigator.vue';
import Hero from './components/Hero.vue';
import Navigator from './components/Navigator.vue';
import Variables from './components/Variables.vue';
import ClassCondition from './components/ClassCondition.vue';
import IfFor from './components/IfFor.vue';
import PropsChildcomponent from './components/PropsChildcomponent.vue';
import EventsPadreHijo from './components/EventsPadreHijo.vue';
import Slots from './components/Slots.vue';
import Formularios from './components/Formularios.vue';
import { RouterView } from 'vue-router';

// variable props para enviar info desde el padre al hijo, se define en el hijo con defineProps y se le asigna un tipo de dato,
//  luego se llama en el padre como un atributo del componente y se le asigna un valor, que puede ser una variable o un string literal.
const info = "Esto es info desde el padre";

//tipo objeto
const person = {
  name: "Juan",
  age: 30
};

//event hijo - padre
const displayName = ref("");

const login = (e) => {
  displayName.value = e;
};

// otra forma event hijo padre sin usar ref, se puede usar una variable normal y asignarle el valor del evento emitido por el hijo, 
// pero no se recomienda porque no es reactiva y no se actualiza en la vista.
let displayName2 = "";
const login2 = (e) => {
  displayName2 = e;
  console.log(displayName2);
};

//variables computadas, variabbles que se actualizan automaticamente cuando cambian las variables de las que dependen, 
// se definen con la funcion computed y se le pasa una funcion que devuelve el valor computado, luego se usan como una variable normal en la vista.
const userName = ref("noe");

const nameLength = computed(() => { 
  return userName.value.length;
});

//metodo whatch, se usa para ejecutar una funcion cada vez que cambia el valor de una variable, 
// se define con la funcion watch y se le pasa la variable a observar y la funcion a ejecutar cuando cambia el valor de la variable, 
// se puede usar para hacer cosas como validar un formulario o hacer una peticion a una API cada vez que cambia el valor de una variable.

//variable a observar
const userNameWatch = ref({name:"noe"});

//primero declarar funcion setter
const setName = () => {
  userNameWatch.value.name = "juan";
};
// luego usar watch para observar cambios en la variable userName y ejecutar una funcion cada vez que cambia su valor,
watch(userNameWatch, (newValue, oldValue) => {
  console.log(`El nombre del usuario ha cambiado de ${oldValue} a ${newValue.name}`);
}, {
  immediate: true, // esta opcion hace que la funcion se ejecute inmediatamente al cargar el componente, no solo cuando cambia el valor de la variable
  deep: true // esta opcion hace que la funcion se ejecute cada vez que cambia cualquier propiedad del objeto userNameWatch, no solo cuando cambia el valor de la variable userNameWatch
});

// watchEffect, es una funcion que se ejecuta cada vez que cambia el valor de cualquier variable reactiva que se use dentro de la funcion,
// se define con la funcion watchEffect y se le pasa una funcion que contiene el codigo a ejecutar cada vez que cambia el valor de cualquier variable reactiva que se use dentro de la funcion,
// se puede usar para hacer cosas como validar un formulario o hacer una peticion a una API cada vez que cambia el valor de cualquier variable reactiva que se use dentro de la funcion.
watchEffect(() => {
  console.log(`El nombre del usuario es: ${userNameWatch.value.name}`);
});

</script>

<template>
  <RouterView />
  <Hero />
  <Navigator/>
  <Variables />
  <ClassCondition />
  <IfFor />

  <h1>Props | comunicacion de padre - hijo </h1>
  <PropsChildcomponent :msg="info" :person="person" />
  <PropsChildcomponent msg="Esto es 2ª info desde el padre" :person="person" />
  <PropsChildcomponent 
  msg="Usando datos de Juan" 
  :person="{ name: person.name, age: person.age }" 
/>

  <h1>Event | comunicacion de hijo - padre </h1>
  <p>El nombre del usuario es (reactivo): {{ displayName }}</p>
  <p>El nombre del usuario es (no reactivo): {{ displayName2 }}</p>
  <EventsPadreHijo @login="login" @login2="login2" />

  <h1>slots | comunicacion de padre - hijo</h1>
  <Slots>
    <p>Contenido desde padre  que se muestra en el slot del componente hijo</p>
  </Slots>

  <Slots>
    <p>Este es otro contenido desde padre que se muestra en el slot del componente hijo</p>
    <p>Lorem ipsum dolor sit amet.</p>
  </Slots>

  <Slots>
  </Slots>

  <Slots>
    <p>Texto principal</p>
    <template v-slot:nombreSlot>
      <p>Contenido para el slot con nombre "nombreSlot"</p>
    </template>
  </Slots>

  <h1>Computed | Propiedades computadas (en App.vue)</h1>
  <p>computed hace que el valor de length dependa del nombre, depende una de otra</p>
  <input type="text" v-model="userName">
  <p>El nombre del usuario es: {{ userName }}</p>
  <p>La longitud del nombre del usuario es: {{ nameLength }}</p>


  <h1>Watch | vigilancia de cambios en variables //asi tambien se puede usar el watchEffect</h1>
  <h2>hola, {{ userNameWatch.name }}</h2>

  <button @click="setName">Cambiar de usuario</button>

  <Formularios /> 

  


  

</template>

<style></style>