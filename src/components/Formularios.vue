<script setup>
import { reactive } from 'vue';

const movie = reactive([
    { id: 1, title: '', year: 1994 },
    { id: 2, title: 'The Godfather', year: 1972 },
    { id: 3, title: 'The Dark Knight', year: 2008 }
]);

const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Movie submitted:', movie);

    // Aquí podrías agregar lógica para enviar los datos a un servidor o realizar otras acciones
    if (movie.title && movie.year) {
        alert(`Movie submitted: ${movie.title} (${movie.year})`); //subiste el valor del formulario a la consola y muestra una alerta con el titulo y año de la pelicula
    } else {
        alert('Please fill in all fields');//si no se llenan todos los campos, muestra una alerta indicando que se deben llenar todos los campos
    }
};
</script>

<template>
    <h1>Formularios | v-model</h1>

<form @submit ="handleSubmit" class="form">
    <label for="title">Title</label>
    <input v-model="movie.title" tipe="text" id="title" placeholder="Enter movie title">
    <label for="year">Year</label>
    <input v-model="movie.year" type="number" id="year" placeholder="Enter movie year">

    <button>Enviar</button>
</form>
</template>


<style>
.form {
    margin-bottom: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
</style>