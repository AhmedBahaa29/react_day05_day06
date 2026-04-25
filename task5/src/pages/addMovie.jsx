import React, { useContext, useState } from 'react';
import { MoviesContext } from '../contexts/moviesContextProviders';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
const AddMovie = () => {
    const [newmovie, setnewMovie] = useState({
        // id,title, popularty, vote_average, poster_path
        "adult": false,
        "backdrop_path": "",
        "genre_ids": [
            10751,
            35,
            12,
            14,
            16
        ],
        // "id": " ",
        "original_language": "en",
        "original_title": "The Super Mario Galaxy Movie",
        "overview": "Having thwarted Bowser's previous plot to marry Princess Peach, Mario and Luigi now face a fresh threat in Bowser Jr., who is determined to liberate his father from captivity and restore the family legacy. Alongside companions new and old, the brothers travel across the stars to stop the young heir's crusade.",
        "popularity": "",
        "poster_path": "",
        "release_date": "2026-04-01",
        "title": "",
        "video": false,
        "vote_average": 6.756,
        "vote_count": 537
    })
    const navigate = useNavigate();
    const { moives, setMovies } = useContext(MoviesContext)
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('http://localhost:3000/movies', newmovie)
            setMovies(perv => [...perv, res.data])
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Added Successfully",
                showConfirmButton: false,
                timer: 1500
            });
            navigate('/')

            setnewMovie({
                "adult": false,
                "backdrop_path": "",
                "genre_ids": [
                    10751,
                    35,
                    12,
                    14,
                    16
                ],
                // "id": " ",
                "original_language": "en",
                "original_title": "The Super Mario Galaxy Movie",
                "overview": "Having thwarted Bowser's previous plot to marry Princess Peach, Mario and Luigi now face a fresh threat in Bowser Jr., who is determined to liberate his father from captivity and restore the family legacy. Alongside companions new and old, the brothers travel across the stars to stop the young heir's crusade.",
                "popularity": "",
                "poster_path": "",
                "release_date": "2026-04-01",
                "title": "",
                "video": false,
                "vote_average": 6.756,
                "vote_count": 537
            })
        } catch (err) {

        }
    }
    const handleChange = (e) => {
        console.log(e.target)
        const { name, value } = e.target
        setnewMovie({ ...newmovie, [name]: value }) //computed property
    }
    return (
       <div className="container my-5">
  <div className="row justify-content-center">
    <div className="col-md-7 col-lg-6">

      <div className="card shadow border-0 rounded-4">
        <div className="card-body p-4">

          <h3 className="text-center mb-4 fw-bold">🎬 Add New Movie</h3>

          <form onSubmit={handleSubmit}>

            {/* Title */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Title</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-film"></i>
                </span>
                <input
                  type="text"
                  name="title"
                  value={newmovie.title}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter movie title"
                  required
                />
              </div>
            </div>

            {/* Poster */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Poster URL</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-image"></i>
                </span>
                <input
                  type="text"
                  name="poster_path"
                  value={newmovie.poster_path}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter poster path"
                  required
                />
              </div>
            </div>

            {/* Backdrop */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Backdrop URL</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-card-image"></i>
                </span>
                <input
                  type="text"
                  name="backdrop_path"
                  value={newmovie.backdrop_path}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter backdrop path"
                  required
                />
              </div>
            </div>

            {/* Popularity */}
            <div className="mb-4">
              <label className="form-label fw-semibold">Popularity</label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-graph-up"></i>
                </span>
                <input
                  type="number"
                  name="popularity"
                  value={newmovie.popularity}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Enter popularity score"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="d-grid gap-2">
              <button type="submit" className="btn btn-primary py-2">
                ➕ Add Movie
              </button>
            </div>

          </form>

        </div>
      </div>

    </div>
  </div>
</div>
    );
}

export default AddMovie;
