<script setup> //setup es una nueva sintaxis de composición de Vue 3 que permite escribir componentes de manera más concisa y organizada. En lugar de usar la opción "data", "methods", "computed", etc., puedes usar funciones y variables directamente dentro del bloque <script setup>.

</script>

<template>
  <div class="hello">
    <h1 class="title">Hola Mundo</h1>
    <p>Bienvenido a tu primera aplicación Vue.js</p>
  </div>

</template>

<style scoped> /* El atributo "scoped" en la etiqueta <style> indica que los estilos definidos dentro de este bloque solo se aplicarán a este componente específico, evitando que afecten a otros componentes o elementos fuera de él. Esto ayuda a mantener los estilos encapsulados y evita conflictos de estilos entre diferentes partes de la aplicación. */
.title {
  text-align: center;
  font-size: 2.5em;
  color: #333;
  margin-top: 50px;
  /* Corregido: 'linear-gradient' y propiedad 'background' */
  background: linear-gradient(to right, #ff7e5f, #feb47b);
}
p {
  text-align: center;
  font-size: 1.5em;
  color: #666;
}
</style>
