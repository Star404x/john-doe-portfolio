const projects = Array.from({ length: 6 }).map((_, i) => ({
  title: `Projet ${i + 1}`,
  text: "Description courte du projet.",
}));

export default function Portfolio() {
  return (
    <section className="py-5">
      <div className="container">
        <h1 className="h2 fw-semibold mb-4">Réalisations</h1>

        <div className="row g-4">
          {projects.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p.title}>
              <article className="card h-100 hover-card">
                <div className="card-body">
                  <h2 className="h5 card-title fw-semibold">{p.title}</h2>
                  <p className="card-text">{p.text}</p>
                  <button className="btn btn-dark btn-hover">Voir</button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
