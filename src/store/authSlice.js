import { createSlice } from '@reduxjs/toolkit'
import {
  getStoredCurrentUser,
  getStoredUsers,
  saveCurrentUser,
  saveUsers,
} from '../utils/storage.js'

const initialState = {
  currentUser: getStoredCurrentUser(),
  users: getStoredUsers(),
  error: '',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const { name, email, password } = action.payload
      const normalizedEmail = email.trim().toLowerCase()
      const existingUser = state.users.find((user) => user.email === normalizedEmail)

      if (existingUser) {
        state.error = 'This email is already registered.'
        return
      }

      const newUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        password,
      }

      state.users.push(newUser)
      state.currentUser = newUser
      state.error = ''
      saveUsers(state.users)
      saveCurrentUser(newUser)
    },
    loginUser: (state, action) => {
      const { email, password } = action.payload
      const normalizedEmail = email.trim().toLowerCase()
      const foundUser = state.users.find(
        (user) => user.email === normalizedEmail && user.password === password,
      )

      if (!foundUser) {
        state.error = 'Invalid email or password.'
        return
      }

      state.currentUser = foundUser
      state.error = ''
      saveCurrentUser(foundUser)
    },
    logout: (state) => {
      state.currentUser = null
      state.error = ''
      saveCurrentUser(null)
    },
  },
})

export const { registerUser, loginUser, logout } = authSlice.actions
export default authSlice.reducer
