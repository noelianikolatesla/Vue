<script setup>
import { ref, watch } from 'vue'; // Importamos ref
import { useRoute } from 'vue-router';
import { useMovieStore } from '../stores/movie';
import HeaderComponent from '../components/HeaderComponent.vue';

const route = useRoute(); // Para acceder a los parámetros de la ruta (como el ID de la película)
const movieStore = useMovieStore(); // Para acceder a las películas desde el store

// 1. Usamos ref() para que sea reactivo
const movie = ref(null);

// Función para buscar la película (para no repetir código)
const updateMovie = (id) => {
    movie.value = movieStore.getMovieById(Number(id));
};

// Carga inicial
updateMovie(route.params.id);

// 2. Observar cambios en el ID de la ruta
watch(
    () => route.params.id,
    (newId) => {
        updateMovie(newId);
    }
);
</script>

<template>
    <HeaderComponent />

    <div v-if="movie">
        <h1>Movie Details</h1>
        <div>
            <h2>Title: {{ movie.title }}</h2>
            <h2>Year: {{ movie.year }}</h2> </div>
    </div>
    <div v-else>
        <p>Movie not found (ID: {{ route.params.id }}).</p>
    </div>

    <hr>
    <h2>
        <router-link :to="{ name: 'movieDetails', params: { id: 2 } }">
            Ir a The Godfather (ID 2)
        </router-link>
    </h2>
</template>