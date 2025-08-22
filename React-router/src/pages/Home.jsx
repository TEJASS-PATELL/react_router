// Home.js
import React from 'react';
import './Home.css'; // Import the CSS file for styling

function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <h1>Welcome to My Homepage</h1>
        <p>Your one-stop destination for all things awesome!</p>
        <img src='Images/f.jpeg' className='home-image'></img>
      </header>
      
      <section className="content">
        <div className="intro">
          <h2>About Us</h2>
          <p>We provide Movie Discription's that enhance your experience.</p>
        </div>
      </section>
      <footer className="home-footer">
        <p>© 2025 My Website. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
