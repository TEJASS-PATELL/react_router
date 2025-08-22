import { NavLink } from "react-router-dom";
import "./Card.css";
export const Card = ({currMovie}) => {
  return (
    <>
  <li>
    <div className="card">
      <img src="./Images/b.jpg" alt={currMovie.imdbID} className="card-img"/>
      <div className="card-content">
        <h2 className="poster-name">{currMovie.Title}</h2>
        <p className="poster-episode">Episode: {currMovie.Episode}</p>
        <NavLink to={`/movies/${currMovie.imdbID}`}>
          <button className="watch">Watch</button>
        </NavLink>
      </div>
    </div>
  </li>
    </>
  )
}
