export default function Portfolio() {
  const projects = [
    {
      title: "Fresh Food",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec PHP et MySQL",
      img: "/images/portfolio/fresh-food.jpg",
      link: "#",
    },
    {
      title: "Restaurant Akira",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec WordPress",
      img: "/images/portfolio/restaurant-japonais.jpg",
      link: "#",
    },
    {
      title: "Espace bien-être",
      subtitle: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec LARAVEL",
      img: "/images/portfolio/espace-bien-etre.jpg",
      link: "#",
    },
    {
      title: "SEO",
      subtitle: "Amélioration du référencement d'un site e-commerce",
      tech: "Utilisation des outils SEO",
      img: "/images/portfolio/seo.jpg",
      link: "#",
    },
    {
      title: "Création d'une API",
      subtitle: "Création d'une API RESTFULL publique",
      tech: "PHP - SYMFONY",
      img: "/images/portfolio/coder.jpg",
      link: "#",
    },
    {
      title: "Maquette d'un site web",
      subtitle: "Création du prototype d'un site",
      tech: "Réalisé avec FIGMA",
      img: "/images/portfolio/screens.jpg",
      link: "#",
    },
  ];

  return (
    <>
      {/* Bandeau image */}
      <section className="page-banner" aria-hidden="true" />

      {/* Titre */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h1 className="display-6 fw-bold mb-2">Portfolio</h1>
          <p className="text-muted mb-3">Voici quelques-unes de mes réalisations.</p>
          <div className="mx-auto banner-line" />
        </div>
      </section>

      {/* Grille de projets */}
      <section className="pb-5 bg-white">
        <div className="container">
          <div className="row g-4">
            {projects.map((p) => (
              <div className="col-12 col-md-6 col-lg-4" key={p.title}>
                <article className="card h-100 portfolio-card">
                  <img
                    src={p.img}
                    className="card-img-top"
                    alt={`Projet ${p.title}`}
                    loading="lazy"
                  />

                  <div className="card-body text-center">
                    <h2 className="h5 fw-bold mb-1">{p.title}</h2>
                    <p className="text-muted mb-3" style={{ fontSize: 13 }}>
                      {p.subtitle}
                    </p>

                    <a
                      href={p.link}
                      className="btn btn-primary btn-portfolio"
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                    >
                      Voir le site
                    </a>
                  </div>

                  <div className="card-footer text-center text-muted small">
                    {p.tech}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
