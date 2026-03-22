import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserStore = defineStore('user', () => {
    const user = ref(null);

    const API_URL = 'https://jsonplaceholder.typicode.com/users/1';

    const getUser = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Error al obtener el usuario');
            }
            const data = await response.json();
            user.value = data; // Asignamos el resultado a la variable reactiva user porque es un ref() y para actualizar su valor se debe usar .value
        } catch (error) {
            console.error('Error:', error);
        }
    };

    return {
        user,
        getUser, // Exportamos la función getUser para que pueda ser utilizada en los componentes que importen este store, sirve para obtener el usuario desde la API y asignarlo a la variable reactiva user
    };

})