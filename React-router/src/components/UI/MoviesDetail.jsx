import React from 'react'
import './MovieCard.css';
import { useLoaderData, useParams } from 'react-router-dom'

export default function MoviesDetail() {
    // const params = useParams();
    // console.log(params);

    const movieData = useLoaderData();
    console.log(movieData);
  return (
    <>
       <div className="cardd">
        <img className="poster" src={movieData.Poster} alt={movieData.Title}/>
        <div className="content">
            <div className="title">{movieData.Title}</div>
            <div className="field">
                <span className="label">Actors: {movieData.Actors}</span>
            </div>
            <div className="field">
                <span className="label">Writer:</span> David Benioff, D.B. Weiss, George R.R. Martin
            </div>
            <div className="field">
                <span className="label">Genre: {movieData.Genre}</span> 
            </div>
            <div className="field">
                <span className="label">Language: {movieData.Language}</span> 
            </div>
            <div className="field">
                <span className="label">Plot: {movieData.Plot}</span>
            </div>
            <div className="field">
                <span className="label">Released: {movieData.Released}</span> 
            </div>
            <div className="field">
                <span className="label">Runtime: {movieData.Runtime}</span> 
            </div>
            <div className="field">
                <span className="label">Season: {movieData.Season}</span>
            </div>
            <div className="field">
                <span className="label">Episode: {movieData.Episode}</span> 
            </div>
            <div className="field">
                <span className="label">imdbRating: {movieData.imdbRating}</span>
            </div>
        </div>
    </div>
    </>
  )
}
