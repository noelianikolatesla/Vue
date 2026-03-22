import { defineStore } from 'pinia';

export const useMovieStore = defineStore('movie', {
    state: () => ({
        movies: [
            { id: 1, title: 'The Shawshank Redemption', year: 1994 },
            { id: 2, title: 'The Godfather', year: 1972 },
            { id: 3, title: 'The Dark Knight', year: 2008 },
        ]
    }),
    actions: {
        addMovie(movie) {
            this.movies.push(movie);
        },

        getMovieById(id) {
            return this.movies.find(movie => movie.id === id);
        }


    },
    persist: true,
})