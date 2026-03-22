<script setup>
import { reactive, computed } from 'vue'; // 👈 Importamos computed
import Header from '../components/HeaderComponent.vue'
import { useMovieStore } from '../stores/movie';
import router from '../router';
import HeaderComponent from '../components/HeaderComponent.vue';
import { onUpdated } from 'vue';

const movieStore = useMovieStore();

const newMovie = reactive({
    title: '',
    year: ''
});

// Esta variable será true si el formulario es inválido, es decir, si el título está vacío o el año es menor a 1888 (el año del primer película).
const isFormInvalid = computed(() => {
    return newMovie.title.trim().length === 0 || newMovie.year < 1888; 
});

const handleSubmit = () => {
    // Doble seguridad: si el formulario es inválido, no hacemos nada
    if (isFormInvalid.value) return;

movieStore.addMovie({
        id: Date.now(), // Generamos un ID único basado en la fecha actual
        title: newMovie.title,
        year: newMovie.year
    });    
    // Reset
    newMovie.title = '';
    newMovie.year = '';

    //navegacio prgramatica
    router.push('/movies');
    //otra forma
    //router.replace('/movies');
    //router.go(-1); // Volver a la página anterior
    //router.push({ name: 'movies' }); // Usar el nombre de la ruta en lugar del path
};

onUpdated(() => {
    console.log("CreateMovie updated");
});
</script>

<template>

    <HeaderComponent />
    <h1>Create Movie</h1>
    <form @submit.prevent="handleSubmit" class="form">
        <label>Title</label>
        <input v-model="newMovie.title" type="text" placeholder="Ej: Inception">
        
        <span v-if="newMovie.title.length === 0" class="error">El título es obligatorio</span>

        <label>Year</label>
        <input v-model="newMovie.year" type="number" placeholder="Ej: 2010">

        <button :disabled="isFormInvalid" :class="{ 'btn-disabled': isFormInvalid }">
            Enviar Película
        </button>
    </form>
</template>

<style scoped>
.error {
    color: red;
    font-size: 0.8rem;
}
.btn-disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
</style>