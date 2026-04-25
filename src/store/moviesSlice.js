import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  getStoredDeletedMovieIds,
  getStoredEditedMovies,
  getStoredFavoriteIds,
  saveDeletedMovieIds,
  saveEditedMovies,
  saveFavoriteIds,
} from '../utils/storage.js'

const API_URL = 'https://ghibliapi.vercel.app/films'

export const fetchMovies = createAsyncThunk('movies/fetchMovies', async () => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch movies from the API.')
  }

  return response.json()
})

const initialState = {
  items: [],
  status: 'idle',
  error: '',
  editedMovies: getStoredEditedMovies(),
  deletedMovieIds: getStoredDeletedMovieIds(),
  favoriteIds: [],
}

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    syncFavoritesForUser: (state, action) => {
      state.favoriteIds = getStoredFavoriteIds(action.payload)
    },
    toggleFavorite: (state, action) => {
      const movieId = action.payload
      const movieIndex = state.favoriteIds.indexOf(movieId)

      if (movieIndex >= 0) {
        state.favoriteIds.splice(movieIndex, 1)
      } else {
        state.favoriteIds.push(movieId)
      }

      const currentUserId = JSON.parse(localStorage.getItem('movieCurrentUser'))?.id ?? null
      saveFavoriteIds(currentUserId, state.favoriteIds)
    },
    saveMovieEdits: (state, action) => {
      const { id, updatedMovie } = action.payload
      state.editedMovies[id] = {
        ...state.editedMovies[id],
        ...updatedMovie,
      }
      state.items = state.items.map((movie) =>
        movie.id === id ? { ...movie, ...updatedMovie } : movie,
      )
      saveEditedMovies(state.editedMovies)
    },
    deleteMovie: (state, action) => {
      const movieId = action.payload

      if (!state.deletedMovieIds.includes(movieId)) {
        state.deletedMovieIds.push(movieId)
      }

      state.items = state.items.filter((movie) => movie.id !== movieId)
      state.favoriteIds = state.favoriteIds.filter((id) => id !== movieId)
      saveDeletedMovieIds(state.deletedMovieIds)

      const currentUserId = JSON.parse(localStorage.getItem('movieCurrentUser'))?.id ?? null
      saveFavoriteIds(currentUserId, state.favoriteIds)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const mergedMovies = action.payload
          .filter((movie) => !state.deletedMovieIds.includes(movie.id))
          .map((movie) => ({
            ...movie,
            ...state.editedMovies[movie.id],
          }))

        state.items = mergedMovies
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Something went wrong while fetching movies.'
      })
  },
})

export const { syncFavoritesForUser, toggleFavorite, saveMovieEdits, deleteMovie } =
  moviesSlice.actions

export default moviesSlice.reducer
