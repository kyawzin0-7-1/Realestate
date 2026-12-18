import { Link } from "react-router-dom";
import "./aboutPage.scss";

function AboutPage() {
  return (
    <div className="aboutPage">
      <div className="aboutHero">
        <span>ABOUT MYANESTATE</span>
        <h1>Helping You Find More Than Just a House.</h1>
        <p>
          We believe finding a home is more than searching for a property. It is
          about finding a place where your next chapter begins.
        </p>
        <Link to="/list">Explore Properties</Link>
      </div>

      <div className="aboutContent">
        <div>
          <span>OUR MISSION</span>
          <h2>Making property discovery simple and accessible.</h2>
        </div>
        <p>
          MyanEstate is a real estate platform designed to connect property
          seekers with property owners. Browse listings, discover new places,
          save your favorite properties, and communicate directly through our
          platform.
        </p>
      </div>

      <div className="aboutValues">
        <div>
          <h3>01. Easy Discovery</h3>
          <p>Find properties with simple search and filters.</p>
        </div>
        <div>
          <h3>02. Direct Connection</h3>
          <p>Communicate with property owners through chat.</p>
        </div>
        <div>
          <h3>03. Better Experience</h3>
          <p>Save your favorite listings and revisit them anytime.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
