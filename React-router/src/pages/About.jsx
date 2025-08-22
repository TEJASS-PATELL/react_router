// About.js
import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about">
      <header className="about-header">
        <h1>About MovieZone</h1>
        <p>Your ultimate destination for everything movies!</p>
      </header>

      <section className="about-content">
        <div className="about-mission">
          <h2>Our Mission</h2>
          <p>
            At MovieZone, we strive to bring you the latest and greatest in the world of cinema.
            From blockbuster hits to indie gems, our goal is to keep you informed, entertained,
            and inspired by the stories that shape our world.
          </p>
        </div>

        <div className="about-team">
          <h2>Meet the Team</h2>
          <div className="team-member">
            <img src="images/john.jpg" alt="John" className="team-image"/>
            <h3>John Doe</h3>
            <p>Founder & Movie Critic</p>
          </div>
          <div className="team-member">
            <img src="images/jane.jpg" alt="Jane" className="team-image"/>
            <h3>Jane Smith</h3>
            <p>Content Creator & Writer</p>
          </div>
        </div>
      </section>

      <footer className="about-footer">
        <p>© 2025 MovieZone. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default About;
