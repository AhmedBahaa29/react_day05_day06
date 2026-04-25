import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard.jsx'
import {
  deleteMovie,
  fetchMovies,
  saveMovieEdits,
  syncFavoritesForUser,
  toggleFavorite,
} from '../store/moviesSlice.js'

function LandingPage({ showFavoritesOnly = false }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { currentUser } = useSelector((state) => state.auth)
  const { items, status, error, favoriteIds } = useSelector((state) => state.movies)
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({
    title: '',
    director: '',
    release_date: '',
    description: '',
  })

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchMovies())
    }
  }, [dispatch, status])

  useEffect(() => {
    dispatch(syncFavoritesForUser(currentUser?.id ?? null))
  }, [currentUser, dispatch])

  const filteredMovies = useMemo(() => {
    if (!showFavoritesOnly) {
      return items
    }

    return items.filter((movie) => favoriteIds.includes(movie.id))
  }, [favoriteIds, items, showFavoritesOnly])

  const protectedAction = () => {
    navigate('/login', {
      state: {
        message: 'Please login or register first to favorite, edit, or delete movies.',
      },
    })
  }

  const handleEditStart = (movie) => {
    setEditingId(movie.id)
    setEditForm({
      title: movie.title,
      director: movie.director,
      release_date: movie.release_date,
      description: movie.description,
    })
  }

  const handleEditSave = (movieId) => {
    dispatch(
      saveMovieEdits({
        id: movieId,
        updatedMovie: editForm,
      }),
    )
    setEditingId(null)
  }

  return (
    <section className="landing-page">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">React Redux Movie App</p>
          <h1>Discover movies, keep favorites, and manage them after login.</h1>
          <p className="hero-copy">
            Movies are fetched from a public API, while login, register, favorites,
            edit, and delete are handled with simple Redux logic and local storage.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <strong>{items.length}</strong>
            <span>Movies loaded</span>
          </div>
          <div className="stat-card">
            <strong>{favoriteIds.length}</strong>
            <span>Your favorites</span>
          </div>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>{showFavoritesOnly ? 'Favorite Movies' : 'All Movies'}</h2>
          <p>
            {currentUser
              ? 'You can favorite, edit, and delete movies.'
              : 'Browse freely. Login first to favorite, edit, or delete.'}
          </p>
        </div>
      </div>

      {status === 'loading' && <p className="info-box">Loading movies...</p>}
      {status === 'failed' && <p className="error-box">{error}</p>}
      {status === 'succeeded' && filteredMovies.length === 0 && (
        <p className="info-box">
          No movies found here yet. Add favorites from the home page after login.
        </p>
      )}

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isAuthenticated={Boolean(currentUser)}
            isFavorite={favoriteIds.includes(movie.id)}
            isEditing={editingId === movie.id}
            editForm={editForm}
            onProtectedAction={protectedAction}
            onFavorite={() => dispatch(toggleFavorite(movie.id))}
            onEditStart={() => handleEditStart(movie)}
            onEditChange={(event) =>
              setEditForm((currentForm) => ({
                ...currentForm,
                [event.target.name]: event.target.value,
              }))
            }
            onEditSave={() => handleEditSave(movie.id)}
            onEditCancel={() => setEditingId(null)}
            onDelete={() => dispatch(deleteMovie(movie.id))}
          />
        ))}
      </div>
    </section>
  )
}

export default LandingPage
