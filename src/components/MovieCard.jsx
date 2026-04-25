function MovieCard({
  movie,
  isAuthenticated,
  isFavorite,
  isEditing,
  editForm,
  onProtectedAction,
  onFavorite,
  onEditStart,
  onEditChange,
  onEditSave,
  onEditCancel,
  onDelete,
}) {
  return (
    <article className="movie-card">
      <img className="movie-poster" src={movie.image} alt={movie.title} />

      <div className="movie-body">
        <div className="movie-heading">
          <div>
            <h3>{movie.title}</h3>
            <p className="movie-meta">
              {movie.release_date} • {movie.director}
            </p>
          </div>
          <span className="rating-chip">RT {movie.rt_score}</span>
        </div>

        {isEditing ? (
          <div className="edit-form">
            <label>
              Title
              <input
                type="text"
                name="title"
                value={editForm.title}
                onChange={onEditChange}
              />
            </label>

            <label>
              Director
              <input
                type="text"
                name="director"
                value={editForm.director}
                onChange={onEditChange}
              />
            </label>

            <label>
              Release year
              <input
                type="text"
                name="release_date"
                value={editForm.release_date}
                onChange={onEditChange}
              />
            </label>

            <label>
              Description
              <textarea
                name="description"
                rows="4"
                value={editForm.description}
                onChange={onEditChange}
              />
            </label>

            <div className="card-actions">
              <button type="button" className="primary-button" onClick={onEditSave}>
                Save
              </button>
              <button type="button" className="ghost-button" onClick={onEditCancel}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="movie-description">{movie.description}</p>

            <div className="card-actions">
              <button
                type="button"
                className={isFavorite ? 'favorite-button active' : 'favorite-button'}
                onClick={isAuthenticated ? onFavorite : onProtectedAction}
              >
                {isFavorite ? 'Favorited' : 'Favorite'}
              </button>

              <button
                type="button"
                className="ghost-button"
                onClick={isAuthenticated ? onEditStart : onProtectedAction}
              >
                Edit
              </button>

              <button
                type="button"
                className="danger-button"
                onClick={isAuthenticated ? onDelete : onProtectedAction}
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  )
}

export default MovieCard
