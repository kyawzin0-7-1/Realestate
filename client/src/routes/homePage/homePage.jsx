import { useContext } from "react";
import SearchBar from "../../components/searchBar/SearchBar";
import "./homePage.scss";
import { AuthContext } from "../../context/AuthContext.jsx";

function HomePage() {
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="homePage">
      <section className="hero">
        <div className="textContainer">
          <div className="wrapper">
            <div className="eyebrow">
              <span className="eyebrowLine"></span>
              YOUR NEXT CHAPTER STARTS HERE
            </div>

            <h1 className="title">
              Find a place
              <br />
              to call <span>home.</span>
            </h1>

            <p className="description">
              Discover a place where comfort meets convenience. Explore
              properties and find the perfect space for your next chapter with
              MyanEstate.
            </p>

            <div className="searchWrapper">
              <SearchBar />
            </div>

            <div className="stats">
              <div className="stat">
                <h2>
                  2,000<span>+</span>
                </h2>
                <p>Properties</p>
              </div>

              <div className="statDivider"></div>

              <div className="stat">
                <h2>
                  1,500<span>+</span>
                </h2>
                <p>Happy Clients</p>
              </div>

              <div className="statDivider"></div>

              <div className="stat">
                <h2>
                  50<span>+</span>
                </h2>
                <p>Locations</p>
              </div>
            </div>
          </div>
        </div>

        <div className="imgContainer">
          <img src="/bg.png" alt="Beautiful modern home" />

          <div className="imageOverlay"></div>

          <div className="imageBadge">
            <div className="badgeIcon">⌂</div>
            <div>
              <span>Find your place</span>
              <strong>Make it your home.</strong>
            </div>
          </div>

          <div className="imageCaption">
            <span>01 / 03</span>
            <div></div>
            <span>DISCOVER YOUR DREAM HOME</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
