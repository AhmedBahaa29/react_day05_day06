import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { createContext } from 'react';
export const MoviesContext=createContext()
const MoviesContextProviders = ({ children }) => { 
const [movies, setMovies] = useState([]);
useEffect(()=>{
  axios.get('http://localhost:3000/movies')
    .then(res => setMovies(res.data))
}, [])

    return (
        <div>
            <MoviesContext.Provider value={{movies,setMovies}}>
            {children}
            </MoviesContext.Provider>
        </div>
    );
}

export default MoviesContextProviders;
