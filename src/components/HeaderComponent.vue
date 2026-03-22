<script setup>
import { useUserStore } from '../stores/user';
import { onMounted } from 'vue';

const userStore = useUserStore(); // Para acceder a los datos del usuario desde el store, creamos una instancia del store

onMounted(() => {
    // Aquí podrías verificar si el usuario ya está logueado, por ejemplo, revisando el localStorage o haciendo una llamada a la API
    userStore.getUser(); // Si tienes un método para obtener el usuario, puedes llamarlo aquí
});
</script>

<template>
    <header class="header">
        <h1>Movies</h1>

        <div class="login-section">
            <p v-if="userStore.user" class="user">{{ userStore.user.name }}</p>
            <button @click="userStore.getUser()">login</button>
        </div>

        <nav>
            <ul class="nav-list">
                <li>
                    <router-link class="link" to="/">Home</router-link>
                </li>
                <li>
                    <router-link class="link" to="/movies">Movies</router-link>
                </li>
                <li>
                    <router-link class="link" :to="{name: 'create'}">Create movies</router-link>
                </li>
            </ul>
        </nav>
    </header>
</template>

<style scoped>
.header {
    background-color: #333;
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.nav-list {
    list-style: none;
    display: flex;
    gap: 20px;
    margin: 0;
    padding: 0;
}
.link {
    color: white;
    text-decoration: none;
    font-size: 18px;
}
.link:hover {
    text-decoration: underline;
}
.login-section {
    display: flex;
    align-items: center;
    gap: 10px;
}
.login-section p {
    margin: 0;
    font-size: 16px;
}
.login-section button {
    padding: 5px 10px;
    font-size: 16px;
    cursor: pointer;
}

.user {
    font-weight: bold;
    display: inline-block;
}   
</style>