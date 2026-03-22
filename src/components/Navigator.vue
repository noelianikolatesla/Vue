<script setup>

</script>

<template>

    <header>
        <nav>
            <ul>
                <li>
                    <a href="#">Inicio</a>
                    <a href="#">Acerca de</a>
                    <a href="#">Servicios</a>
                    <a href="#">Contacto</a>
                </li>
            </ul>
        </nav>
    </header>
</template>


<style scoped>
header {
    background-color: #333;
    color: white;
    padding: 10px 0;
    nav ul {
        list-style: none;
        display: flex;
        justify-content: center;
        margin: 0;
        padding: 0;
    }
    nav ul li {
        margin: 0 15px; 
    }
    nav ul li a {
        color: white;
        text-decoration: none;
        font-size: 1.2em;
        padding: 5px 10px;
    }
}
</style>