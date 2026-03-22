<script setup>
    const myCondition = true;
    const myCondition2 = false;

    //directiva v-for
    const movies = ["item 1", "item 2", "item 3", "item 4"];


    //renderizar lista de objetos de animales con id, name y img
    const animals = [
        { id: 1, name: "perro", img: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
        { id: 2, name: "gato", img: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
        { id: 3, name: "conejo", img: "https://cdn-icons-png.flaticon.com/512/616/616408.png" },
    ];
</script>

<template>

    <h1>Directiva v-if</h1>
    <p v-if="myCondition">este texto se muestra si la condicion es verdadera</p>
    <p v-else-if="myCondition2">muestra el texto si se cumple la condicion 2</p>
    <p v-else>este texto se muestra si la condicion es falsa</p>

    <h1>Directiva v-for</h1>
    <ul>
        <li v-for="movie in movies" :key="movie">
            {{ movie }}
        </li>
    </ul>
    <h1>Directiva v-for con index</h1>
    <p v-for="(movie, index) in movies" :key="movie">
        {{ index + 1 }} - {{ movie }}
    </p>
    <h1>renderizar lista de objetos</h1>
    <ul>
        <li v-for="animal in animals" :key="animal.id">
            <img :src="animal.img" alt="animal.name" width="50">
            {{ animal.name }}
        </li>
    </ul>
</template>