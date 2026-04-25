import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router-dom';
import { MoviesContext } from '../contexts/moviesContextProviders';
import { useContext } from 'react';

const Details = () => {
    const [movieDetails, setMovieDetails] = useState({})
    const {movies,setMovies} = useContext(MoviesContext)

    const { id } = useParams()
    useEffect(()=> {
        setMovieDetails(movies.find((movie)=>movie.id.toString()===id))
    }, [movies,id])
    
    if (!movieDetails) return <h2>Loading...</h2>
    return (
        <>
            <div className="container my-5">
  <div className="card border-0 shadow-lg overflow-hidden">
    
    <div className="row g-0">
      
      {/* Image */}
      <div className="col-md-5">
        <img
          src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
          className="img-fluid h-100 w-100"
          alt={movieDetails.title}
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Content */}
      <div className="col-md-7">
        <div className="card-body p-4 d-flex flex-column justify-content-between h-100">
          
          <div>
            <h2 className="fw-bold mb-3">{movieDetails.title}</h2>

            <div className="d-flex flex-wrap gap-3 mb-3">

              <span className="badge bg-primary p-2">
                <i className="bi bi-calendar me-1"></i>
                {movieDetails.release_date}
              </span>

              <span className="badge bg-warning text-dark p-2">
                <i className="bi bi-star-fill me-1"></i>
                {movieDetails.vote_average}
              </span>

              <span className="badge bg-success p-2">
                <i className="bi bi-graph-up me-1"></i>
                {movieDetails.popularity}
              </span>

            </div>

            <p className="text-muted" style={{ lineHeight: "1.7" }}>
              {movieDetails.overview}
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-danger px-4">
              <i className="bi bi-play-fill me-1"></i>
              Watch Now
            </button>

            <button className="btn btn-outline-dark px-4">
              <i className="bi bi-bookmark-plus me-1"></i>
              Save
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</div>
        </>
    );
}

export default Details;
