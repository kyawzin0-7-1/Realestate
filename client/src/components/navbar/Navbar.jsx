import { useContext, useState, useEffect } from "react";
import "./navbar.scss";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useNotificationStore } from "../../lib/notificationStore";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser } = useContext(AuthContext);

  const fetchNotifications = useNotificationStore((state) => state.fetch);
  const resetNotifications = useNotificationStore((state) => state.reset);
  const number = useNotificationStore((state) => state.number);

  useEffect(() => {
    if (currentUser) {
      fetchNotifications().catch((err) => console.log(err));
    } else {
      resetNotifications();
    }
  }, [currentUser, fetchNotifications, resetNotifications]);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="left">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src="/myan.png" alt="MyanEstate logo" />
          <span>MyanEstate</span>
        </Link>

        <div className="desktopLinks">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/agents">Agents</Link>
        </div>
      </div>

      <div className="right">
        {currentUser ? (
          <div className="user">
            <Link to="/profile" className="avatarLink" onClick={closeMenu}>
              <img
                src={currentUser.avatar || "/noavatar.png"}
                alt="User Avatar"
              />
            </Link>
            <span>{currentUser.username}</span>

            <Link to="/profile" className="profile">
              {number > 0 && <div className="notification">{number}</div>}
              Profile
            </Link>
          </div>
        ) : (
          <div className="authLinks">
            <Link to="/login">Sign in</Link>
            <Link to="/register" className="register">
              Sign up
            </Link>
          </div>
        )}

        <button
          type="button"
          className="menuIcon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className={open ? "bar open" : "bar"}></span>
          <span className={open ? "bar open" : "bar"}></span>
          <span className={open ? "bar open" : "bar"}></span>
        </button>
      </div>

      <div className={open ? "mobileMenu active" : "mobileMenu"}>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/about" onClick={closeMenu}>
          About
        </Link>
        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>
        <Link to="/agents" onClick={closeMenu}>
          Agents
        </Link>

        {currentUser ? (
          <Link to="/profile" onClick={closeMenu} className="mobileProfile">
            Profile
            {number > 0 && <span className="mobileNotification">{number}</span>}
          </Link>
        ) : (
          <>
            <Link to="/login" onClick={closeMenu}>
              Sign in
            </Link>
            <Link to="/register" onClick={closeMenu} className="mobileRegister">
              Sign up
            </Link>
          </>
        )}
      </div>

      {open && <div className="menuOverlay" onClick={closeMenu}></div>}
    </nav>
  );
}

export default Navbar;
