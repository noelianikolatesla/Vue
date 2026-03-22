<script setup>
//definir las props que se van a recibir desde el padre, se le asigna un nombre y un tipo de dato, 
// en este caso se recibe una prop de tipo string y otra de tipo objeto.
defineProps({
    msg: String,
    person: {
        type: Object, // Las props de objeto se definen como 'Object'
        default: () => ({ name: 'Invitado', age: 0 }) // Valor por defecto si no se envía
    }

})

</script>

<template>

    <h2>Este es un componente hijo</h2>
    <p>Mensaje de padre: {{ msg }}</p>
    <div>Datos del objeto user: {{ person.name }} - {{ person.age }}</div>

</template>

<style scoped></style>