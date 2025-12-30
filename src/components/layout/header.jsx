import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <NavLink className="navbar-brand fw-semibold" to="/">
          John Doe
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
          aria-controls="mainNav"
          aria-expanded="false"
          aria-label="Ouvrir le menu"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <nav className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-lg-2 text-uppercase">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  "nav-link navlink-ux" + (isActive ? " active" : "")
                }
              >
                Accueil
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  "nav-link navlink-ux" + (isActive ? " active" : "")
                }
              >
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/realisations"
                className={({ isActive }) =>
                  "nav-link navlink-ux" + (isActive ? " active" : "")
                }
              >
                Réalisations
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  "nav-link navlink-ux" + (isActive ? " active" : "")
                }
              >
                Contact
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/mentions-legales"
                className={({ isActive }) =>
                  "nav-link navlink-ux" + (isActive ? " active" : "")
                }
              >
                Mentions légales
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
