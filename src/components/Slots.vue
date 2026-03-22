<script setup>

</script>

<template>

    <div class="child">
        <h2>Este es un componente hijo con slot</h2>
        <slot>
            <h4>contenido por defecto por si desde el componente padre no se le envia nada</h4>
        </slot>

        <slot name="nombreSlot"></slot>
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