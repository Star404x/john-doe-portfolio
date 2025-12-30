import GithubModal from "../components/ui/GithubModal";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="home-hero d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="display-3 fw-bold mb-3">Bonjour, je suis John Doe</h1>
          <h2 className="display-6 fw-semibold mb-4">Développeur web full stack</h2>
          
          <button
            type="button"
            className="btn btn-danger px-4 btn-hover"
            data-bs-toggle="modal"
            data-bs-target="#githubModal"
          >
            En savoir plus
          </button>
        </div>
      </section>

      {/* SECTION A PROPOS + COMPETENCES */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4">
                {/* A PROPOS */}
                <div className="col-12 col-lg-6">
                  <h3 className="h4 fw-semibold mb-2">A propos</h3>
                  <div className="section-line mb-4" />

                  <img
                    src="/images/john-doe-about.jpg"
                    alt="John Doe au travail"
                    className="img-fluid rounded mb-3"
                  />

                  <p className="text-muted">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex delectus
                    reiciendis impedit aut iure enim placeat? Natus, neque at?
                  </p>
                  <p className="text-muted">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex delectus
                    reiciendis impedit aut iure enim placeat? Natus, neque at?
                  </p>
                  <p className="text-muted mb-0">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
                    necessitatibus consectetur tempore perferendis nostrum, ex delectus
                    reiciendis impedit aut iure enim placeat? Natus, neque at?
                  </p>
                </div>

                {/* COMPETENCES */}
                <div className="col-12 col-lg-6">
                  <h3 className="h4 fw-semibold mb-2">Mes compétences</h3>
                  <div className="section-line mb-4" />

                  <Skill label="HTML5" value={90} barClass="bg-danger" />
                  <Skill label="CSS3" value={80} barClass="bg-info" />
                  <Skill label="JAVASCRIPT" value={70} barClass="bg-warning" />
                  <Skill label="PHP" value={60} barClass="bg-success" />
                  <Skill label="REACT" value={50} barClass="bg-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODALE GITHUB */}
      <GithubModal />
    </>
  );
}

/* Petit composant interne pour coller à la maquette */
function Skill({ label, value, barClass }) {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between small fw-semibold mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="progress" style={{ height: 8 }}>
        <div
          className={`progress-bar ${barClass}`}
          role="progressbar"
          style={{ width: `${value}%` }}
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>
    </div>
  );
}
