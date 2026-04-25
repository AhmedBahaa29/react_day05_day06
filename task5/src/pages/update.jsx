import React, { useContext, useEffect, useState } from 'react';
import { MoviesContext } from '../contexts/moviesContextProviders';
import axios from 'axios';
import { useLoaderData, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
const UpdateMovie = () => {
    const [movieDetails, setMovieDetails] = useState({})
    const { movies, setMovies } = useContext(MoviesContext)
    const navigate = useNavigate();
    const { id } = useParams()
    useEffect(() => {
        setMovieDetails(movies.find((movie) => movie.id.toString() === id))
    }, [movies, id])
    console.log(movieDetails)
    if (!movieDetails?.id) return <h2>Loading...</h2>
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.put(`http://localhost:3000/movies/${id}`, movieDetails)
            setMovies(prev =>
                prev.map(movie => {
                    if (movie.id === movieDetails.id) {
                        return res.data
                    }
                    else {
                        return movie
                    }
                })
            );

            navigate('/')

        } catch (err) {
            console.log(err)
        }
    }
    const handleChange = (e) => {
        console.log(e.target)
        const { name, value } = e.target
        setMovieDetails({ ...movieDetails, [name]: value }) //computed property
    }
    return (
        <>
        <div className="container my-5">
  <div className="row justify-content-center">
    <div className="col-lg-8">

      <div className="card border-0 shadow rounded-4 overflow-hidden">
        <div className="row g-0">

          {/* Preview Image */}
          <div className="col-md-5 bg-dark d-flex align-items-center justify-content-center">
            <img
              src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
              alt={movieDetails.title}
              className="img-fluid p-3"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />
          </div>

          {/* Form */}
          <div className="col-md-7">
            <div className="card-body p-4">

              <h4 className="fw-bold mb-4 text-success">
                ✏️ Update Movie
              </h4>

              <form onSubmit={handleSubmit}>

                {/* Title */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={movieDetails.title}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Poster */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Poster URL</label>
                  <input
                    type="text"
                    name="poster_path"
                    value={movieDetails.poster_path}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Backdrop */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">Backdrop URL</label>
                  <input
                    type="text"
                    name="backdrop_path"
                    value={movieDetails.backdrop_path}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Popularity */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Popularity</label>
                  <input
                    type="number"
                    name="popularity"
                    value={movieDetails.popularity}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                {/* Buttons */}
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-success w-100">
                    💾 Save Changes
                  </button>

                 
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</div></>
    );
}

export default UpdateMovie;
