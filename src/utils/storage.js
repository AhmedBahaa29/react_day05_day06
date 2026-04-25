const USERS_KEY = 'movieUsers'
const CURRENT_USER_KEY = 'movieCurrentUser'
const EDITED_MOVIES_KEY = 'movieEditedMovies'
const DELETED_MOVIES_KEY = 'movieDeletedMovies'
const FAVORITES_KEY = 'movieFavorites'

function readJson(key, fallbackValue) {
  const item = localStorage.getItem(key)

  if (!item) {
    return fallbackValue
  }

  try {
    return JSON.parse(item)
  } catch {
    return fallbackValue
  }
}

export function getStoredUsers() {
  return readJson(USERS_KEY, [])
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getStoredCurrentUser() {
  return readJson(CURRENT_USER_KEY, null)
}

export function saveCurrentUser(user) {
  if (!user) {
    localStorage.removeItem(CURRENT_USER_KEY)
    return
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

export function getStoredEditedMovies() {
  return readJson(EDITED_MOVIES_KEY, {})
}

export function saveEditedMovies(movies) {
  localStorage.setItem(EDITED_MOVIES_KEY, JSON.stringify(movies))
}

export function getStoredDeletedMovieIds() {
  return readJson(DELETED_MOVIES_KEY, [])
}

export function saveDeletedMovieIds(ids) {
  localStorage.setItem(DELETED_MOVIES_KEY, JSON.stringify(ids))
}

export function getStoredFavoriteIds(userId) {
  if (!userId) {
    return []
  }

  const favoritesByUser = readJson(FAVORITES_KEY, {})
  return favoritesByUser[userId] || []
}

export function saveFavoriteIds(userId, favoriteIds) {
  if (!userId) {
    return
  }

  const favoritesByUser = readJson(FAVORITES_KEY, {})
  favoritesByUser[userId] = favoriteIds
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoritesByUser))
}
