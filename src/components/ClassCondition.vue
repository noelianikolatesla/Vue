<script setup>
import { ref } from 'vue';

//definimos el estado de la clase
const isCompleted = ref(false);
const isUrgent = ref(false);
const theme = ref('light'); //para alternar entre temas claro y oscuro

//funcion para alternar el estado de la clase
const toggleUrgent = () => {
    isUrgent.value = !isUrgent.value;
};
</script>


<template>
    <div class = "container" :class="theme">
        <div
            class="card"
            :class="{
                'is-done': isCompleted,
                'is-urgent': isUrgent & !isCompleted
            }"
        >

            <h3>Mi Tarea</h3>
            <p>Estado: {{  isCompleted ? 'Terminada' : 'En proceso'}}</p>

            <div class = "actions">
                <button @click = "isCompleted = !isCompleted">
                    {{ isCompleted ? 'Desmarcaar' : 'completar' }}
                </button>

                <button @click="toggleUrgent">
                    {{ isUrgent ? 'Quitar Urgencia' : 'Hacer Urgente' }}
                </button>
            </div>
        </div>

        <button
            :class="['btn-theme', theme === 'dark' ? 'btn-light' : 'btn-dark']"
            @click="theme = theme === 'light' ? 'oscuro' : 'claro'"
        >
            Cambiar a modo {{ theme === 'light' ? 'oscuro' : 'claro' }}

        </button>

    </div>
</template>

<style scoped>
.container {padding: 20px; transition: all 0.3s;} /* que es transition all*/
.dark {background-color: #222; color:white;}

.card {
    border: 2px solid #ccc;
    padding: 1 rem; /*que es rem*/ 
    border-radius: 8px;
    transition: 0.3s;
    background: white;
    color: black;
}

/* Clase condicionada COMPLETADA*/
.is-done {
    border-color: #42b883;
    background-color: #e6ffed;
    text-decoration: line-through; /*que es line through*/
    opacity: 0.7;
}

/* Clase condicionada: Urgente */
.is-urgent {
  border-color: #ff4d4f;
  background-color: #fff1f0;
  box-shadow: 0 0 10px rgba(255, 77, 79, 0.5);
}

.actions { margin-top: 10px; display: flex; gap: 5px; } /* revisar display flex*/
.btn-theme { margin-top: 20px; padding: 10px; cursor: pointer; }

</style>