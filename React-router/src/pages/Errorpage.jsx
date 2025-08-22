import React from 'react'
import { NavLink, useNavigate, useRouteError } from 'react-router-dom'

function Errorpage() {

    const navigate = useNavigate();
    const gotopreviouspage = () => {
        // navigate("/about"); 
        navigate(-1);
    }

    const error = useRouteError();
    console.log(error);

    if(error.status === 404){
  return (
    <section className='Error'>
        <div id='error-txt'>
            <div style={{display: 'flex', alignItems: 'center',justifyContent:'center'}}>
                <img style={{height: "35%", width: "35%", cursor: 'pointer'}}  src='./Images/a.jpg' alt='404 Page'></img>
            </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center',justifyContent:'center', flexDirection:'column'}}>
            <h2>The page you are looking for is not found....</h2>
            <div>
            <NavLink className='button' to='/'>Back to Home page</NavLink>
            <button onClick={gotopreviouspage} className='buttonn'>Back to previous page</button>
            </div>
        </div>
    </section>
  )
}
}

export default Errorpage