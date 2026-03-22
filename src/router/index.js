import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import CreateMovie from '../views/CreateMovie.vue'
import Movies from '../views/Movies.vue'
import Header from '../components/HeaderComponent.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { 
            path: '/', 
            name: 'Home',
            component: Home 
        },
                { 
            path: '/movies', 
            name: 'movies',
            component: Movies 
        },
        {
            path: '/movies/:id',
            name: 'movieDetails',
            component: () => import('../views/MovieDetails.vue'), // Carga perezosa, sirve para optimizar el rendimiento al cargar la página solo cuando se accede a ella
            props: true, // Permite pasar el id como prop al componente, sirve para acceder al id de la película desde el componente MovieDetails.vue
        },
        { 
            path: '/create', 
            name: 'create',
            component: CreateMovie 
        },
    ]

})

export default router