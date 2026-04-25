import React from 'react';
import { Link } from 'react-router-dom';

const View = ({ id, title, popularty, vote_average, poster_path, deletefun }) => {
    const handeDeletion = () => {
        deletefun(id)
    }
    return (

      <div className="card border-0 shadow rounded-4 overflow-hidden h-100">

  {/* Image */}
  <div className="position-relative">
    <img
      src={`https://image.tmdb.org/t/p/w500/${poster_path}`}
      className="card-img-top"
      alt={title}
      style={{ height: "320px", objectFit: "cover" }}
    />

    {/* Rating Badge */}
    <span className="position-absolute top-0 end-0 m-2 badge bg-warning text-dark">
      ⭐ {vote_average}
    </span>
  </div>

  {/* Content */}
  <div className="card-body text-center d-flex flex-column">

    <h5 className="card-title fw-bold mb-2">{title}</h5>

    <p className="text-muted small mb-3">
      Popularity: {popularty}
    </p>

    {/* Buttons */}
    <div className="mt-auto d-grid gap-2">

      <Link to={`/movies/${id}`}>
        <button className="btn btn-outline-dark w-100">
          View Details
        </button>
      </Link>

      <div className="d-flex gap-2">
        <Link to={`/movies/update/${id}`} className="w-50">
          <button className="btn btn-dark w-100">
             Update
          </button>
        </Link>

        <button
          className="btn btn-dark w-50"
          onClick={handeDeletion}
        >
          Delete
        </button>
      </div>

    </div>
  </div>
</div>
    );
}

export default View;
