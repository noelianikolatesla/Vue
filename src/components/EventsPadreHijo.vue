<script setup>

import { ref } from 'vue';

//definir el evento que se va a emitir, se le asigna un nombre y se le puede pasar un array de argumentos que se van a enviar al padre, en este caso no se envia ningun argumento.
const emit = defineEmits(['login']);

//event hijo a padre
const userName = ref("adrian");

//crear funcion
const login = () => {
    //emitir el evento, se le asigna el nombre del evento definido anteriormente y se le pueden pasar los argumentos que se van a enviar al padre, en este caso no se envia ningun argumento.
    emit('login', userName.value);
};
</script>

<template>

    <div class="child">
        <h2>Este es un componente hijo de events</h2>

        <p>El nombre del usuario es: {{ userName }}</p>

        <button @click="login">login</button>

    </div>
</template>

<style scoped>
.child {
    background-color: #f0f0f0;
    padding: 20px;
    border-radius: 5px;
    text-align: center;
}
</style>