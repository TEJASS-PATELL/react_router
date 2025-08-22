import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Card } from '../components/UI/Card';

export default function Movie() {

  const moviesData = useLoaderData();
  console.log(moviesData);
  return (
    <>
    <ul className="movie-list">
    {moviesData.Episodes.map((currMovie) => {
      return <Card key={currMovie.imdbID} currMovie={currMovie}>        
      </Card>
    })}
    </ul>
    </>
  )
}
