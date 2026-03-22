<script setup>
import { onMounted, onUnmounted } from 'vue';
import HeaderComponent from '../components/HeaderComponent.vue';
import Header from '../components/HeaderComponent.vue'
import { useMovieStore } from '../stores/movie';

const movieStore = useMovieStore();
onMounted(() => {
    // Aquí podrías cargar las películas desde una API o desde el localStorage
    // Por ejemplo, si tienes un método en tu store para cargar las películas, podrías llamarlo aquí
    // movieStore.loadMovies(); // Si tienes un método para cargar las películas, puedes llamarlo aquí
    console.log("Movies mounted");
});

onUnmounted(() => {
    // Aquí podrías realizar cualquier limpieza necesaria, como cancelar solicitudes pendientes o limpiar el estado del store
    // Por ejemplo, si tienes un método en tu store para limpiar las películas, podrías llamarlo aquí
    // movieStore.clearMovies(); // Si tienes un método para limpiar las películas, puedes llamarlo aquí

    console.log("Movies unmounted");
});

</script>

<template>
    <HeaderComponent />
    <h1>Movies</h1>
    <ul>
        <li v-for="movie in movieStore.movies" :key="movie.id" class="movie">
            <h2>
            <router-link :to="`/movies/${movie.id}`">
            {{ movie.title }} 
            </router-link>
            </h2>
            
            ({{ movie.year }})
        </li>
    </ul>
</template>

<style>
.movie {
    font-size: 18px;
    margin-bottom: 10px;
}


</style>