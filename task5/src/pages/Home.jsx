import React, { cache, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import View from '../components/view';
import { v4 as uuidv4 } from "uuid"
import { useLoaderData } from 'react-router-dom';
import {MoviesContext} from '../contexts/moviesContextProviders';
const Home = () => {
    const {movies,setMovies} = useContext(MoviesContext)
    const deleteFunction = async (id) => {
       
                try {
                    await axios.delete(`http://localhost:3000/movies/${id}`);

                    setMovies(prev => prev.filter(movie => movie.id !== id));

                } catch (err) {
                }
            }

        
    
    return (
        <div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", margin: "20px", gap: "20px" }}>
                {
                    movies.map((movie) => { return <View key={uuidv4()} id={movie.id} title={movie.title} popularty={movie.popularity} vote_average={movie.vote_average} poster_path={movie.poster_path} deletefun={deleteFunction}></View> })
                }
            </div>
        </div>
    );
}

export default Home;


