<script setup>
import HeaderComponent from '../components/HeaderComponent.vue';
import Header from '../components/HeaderComponent.vue'
import { ref } from 'vue';


const counter = ref(0);
</script>

<template>

    <HeaderComponent />
    <h1>Home</h1>

    <h2 id="counter">Counter: {{ counter }} <button @click="counter++" id="counter-button"></button></h2>


</template>


<style scoped> 
#counter {
    font-size: 24px;
    color: #333;
}
#counter-button {
    padding: 10px 20px;
    font-size: 16px;
    background-color: #007BFF;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

</style>