import { Link } from "react-router-dom";
import "./agentsPage.scss";

function AgentsPage() {
  return (
    <div className="agentsPage">
      <div className="agentsHero">
        <span>OUR PROPERTY COMMUNITY</span>
        <h1>Connect With Property Owners</h1>
        <p>
          Discover available properties and connect directly with the people who
          listed them.
        </p>
        <Link to="/list">Explore Listings</Link>
      </div>

      <div className="agentsInfo">
        <div>
          <h2>Find the Right Property Owner</h2>
          <p>
            Every property listing connects you with its owner. Explore
            properties, view listing details, and use our built-in chat to start
            a conversation.
          </p>
        </div>

        <Link to="/list">Browse Properties →</Link>
      </div>
    </div>
  );
}

export default AgentsPage;
