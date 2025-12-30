export default function Services() {
  const services = [
    {
      icon: "bi-pen",
      title: "UX Design",
      text:
        "L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préoccupations. L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible.",
    },
    {
      icon: "bi-code-slash",
      title: "Développement web",
      text:
        "Le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.).",
    },
    {
      icon: "bi-search",
      title: "Référencement",
      text:
        "Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site.",
    },
  ];

  return (
    <>
      {/* Bandeau image */}
      <section className="page-banner" aria-hidden="true" />

      {/* Titre */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h1 className="display-6 fw-bold mb-2">Mon offre de services</h1>
          <p className="text-muted mb-3">
            Voici les prestations sur lesquelles je peux intervenir
          </p>
          <div className="mx-auto banner-line" />
        </div>
      </section>

      {/* Cards */}
      <section className="pb-5 bg-white">
        <div className="container">
          <div className="row g-4 justify-content-center">
            {services.map((s) => (
              <div className="col-12 col-md-6 col-lg-4" key={s.title}>
                <article className="card h-100 text-center p-4 service-card">
                  <div className="service-icon mb-3">
                    <i className={`bi ${s.icon}`} aria-hidden="true" />
                  </div>

                  <h2 className="h4 fw-bold mb-3">{s.title}</h2>

                  <p className="text-muted mb-0" style={{ fontSize: 14 }}>
                    {s.text}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
