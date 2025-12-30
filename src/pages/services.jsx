const services = [
  { title: "Développement Web", text: "Sites vitrines, landing pages, etc." },
  { title: "Intégration", text: "Intégration HTML/CSS responsive." },
  { title: "SEO (bases)", text: "Bonnes pratiques techniques." },
];

export default function Services() {
  return (
    <section className="py-5">
      <div className="container">
        <h1 className="h2 fw-semibold mb-4">Services</h1>

        <div className="row g-4">
          {services.map((s) => (
            <div className="col-12 col-md-6 col-lg-4" key={s.title}>
              <article className="card h-100 hover-card">
                <div className="card-body">
                  <h2 className="h5 card-title fw-semibold">{s.title}</h2>
                  <p className="card-text">{s.text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
