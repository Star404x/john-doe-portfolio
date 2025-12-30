import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="py-5">
      <div className="container">
        <h1 className="h2 fw-semibold">404</h1>
        <p>Page introuvable.</p>
        <Link className="btn btn-dark btn-hover" to="/">
          Retour à l’accueil
        </Link>
      </div>
    </section>
  );
}
