import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-auto py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <h3 className="h5 fw-semibold">John Doe</h3>
            <p className="mb-1">1 rue Exemple, 75000 Paris</p>
            <p className="mb-1">+33 6 00 00 00 00</p>
            <p className="mb-3">john.doe@email.com</p>

            <div className="d-flex gap-3">
              <a
                className="social-link"
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="GitHub"
              >
                <i className="bi bi-github fs-4" />
              </a>
              <a
                className="social-link"
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter fs-4" />
              </a>
              <a
                className="social-link"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin fs-4" />
              </a>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <h3 className="h5 fw-semibold">Pages</h3>
            <ul className="list-unstyled">
              <li><Link className="footer-link" to="/">Home</Link></li>
              <li><Link className="footer-link" to="/services">Services</Link></li>
              <li><Link className="footer-link" to="/portfolio">Portfolio</Link></li>
              <li><Link className="footer-link" to="/contact">Contact</Link></li>
              <li><Link className="footer-link" to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

          <div className="col-12 col-lg-4">
            <h3 className="h5 fw-semibold">Dernières réalisations</h3>
            <ul className="list-unstyled">
              <li><Link to="/portfolio" className="text-light text-decoration-none">Fresh Food</Link></li>
              <li><Link to="/portfolio" className="text-light text-decoration-none">Restaurant Akira</Link></li>
              <li><Link to="/portfolio" className="text-light text-decoration-none">Espace bien-être</Link></li>
              <li><Link to="/portfolio" className="text-light text-decoration-none">SEO</Link></li>
              <li><Link to="/portfolio" className="text-light text-decoration-none">Création d’une API</Link></li>
              <li><Link to="/portfolio" className="text-light text-decoration-none">Maquette d’un site</Link></li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary my-4" />
        <p className="mb-0 text-secondary small">
          © {new Date().getFullYear()} John Doe — Tous droits réservés
        </p>
      </div>
    </footer>
  );
}
