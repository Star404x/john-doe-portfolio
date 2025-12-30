export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation native HTML5
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    // Projet : simple feedback
    form.reset();
    form.classList.remove("was-validated");
    alert("Merci ! Votre message a bien été envoyé.");
  };

  return (
    <main className="page-content">
      <section className="py-5 bg-light">
        <div className="container">
          {/* Titre */}
          <header className="text-center mb-4">
            <h1 className="display-5 fw-semibold mb-2">Contact</h1>
            <p className="text-muted mb-3">
              Pour me contacter en vue d&apos;un entretien ou d&apos;une future collaboration,
              merci de remplir le formulaire de contact.
            </p>
            <div className="mx-auto" style={{ width: 360, maxWidth: "80%" }}>
              <hr className="border-primary opacity-100" />
            </div>
          </header>

          {/* Carte principale */}
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-lg-5">
              <div className="row g-4">
                {/* Colonne Formulaire */}
                <div className="col-12 col-lg-6">
                  <h2 className="h4 fw-semibold mb-3">Formulaire de contact</h2>
                  <hr className="border-primary opacity-100 mb-4" />

                  <form className="needs-validation" noValidate onSubmit={handleSubmit}>
                    {/* Nom */}
                    <div className="mb-3">
                      <label htmlFor="name" className="visually-hidden">
                        Votre nom
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className="form-control"
                        placeholder="Votre nom"
                        required
                        autoComplete="name"
                      />
                      <div className="invalid-feedback">Veuillez renseigner votre nom.</div>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                      <label htmlFor="email" className="visually-hidden">
                        Votre adresse email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        placeholder="Votre adresse email"
                        required
                        autoComplete="email"
                      />
                      <div className="invalid-feedback">
                        Veuillez renseigner une adresse email valide.
                      </div>
                    </div>

                    {/* Téléphone */}
                    <div className="mb-3">
                      <label htmlFor="phone" className="visually-hidden">
                        Votre numéro de téléphone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="form-control"
                        placeholder="Votre numéro de téléphone"
                        required
                        autoComplete="tel"
                        pattern="^[0-9+\\s().-]{6,}$"
                      />
                      <div className="invalid-feedback">
                        Veuillez renseigner un numéro de téléphone valide.
                      </div>
                    </div>

                    {/* Sujet */}
                    <div className="mb-3">
                      <label htmlFor="subject" className="visually-hidden">
                        Sujet
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        className="form-control"
                        placeholder="Sujet"
                        required
                      />
                      <div className="invalid-feedback">Veuillez renseigner un sujet.</div>
                    </div>

                    {/* Message */}
                    <div className="mb-4">
                      <label htmlFor="message" className="visually-hidden">
                        Votre message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-control"
                        placeholder="Votre message"
                        rows="10"
                        required
                      />
                      <div className="invalid-feedback">Veuillez écrire un message.</div>
                    </div>

                    <button type="submit" className="btn btn-primary px-4 btn-hover">
                      Envoyer
                    </button>
                  </form>
                </div>

                {/* Colonne Coordonnées */}
                <div className="col-12 col-lg-6">
                  <h2 className="h4 fw-semibold mb-3">Mes coordonnées</h2>
                  <hr className="border-primary opacity-100 mb-4" />

                  <div className="mb-3">
                    <p className="fw-semibold mb-2">John Doe</p>

                    <div className="d-flex align-items-start gap-2 mb-1">
                      <i className="bi bi-geo-alt" aria-hidden="true" />
                      <span>
                        40 rue Laure Diebold
                        <br />
                        69009 Lyon, France
                      </span>
                    </div>

                    <div className="d-flex align-items-center gap-2 mb-1">
                      <i className="bi bi-phone" aria-hidden="true" />
                      <a className="link-dark text-decoration-none" href="tel:+331020304050">
                        10 20 30 40 50
                      </a>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-envelope" aria-hidden="true" />
                      <a
                        className="link-dark text-decoration-none"
                        href="mailto:john.doe@gmail.com"
                      >
                        john.doe@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Google Map responsive */}
                  <div className="ratio ratio-16x9 rounded overflow-hidden border">
                    <iframe
                      title="Google Map - John Doe"
                      src="https://www.google.com/maps?q=40%20Rue%20Laure%20Diebold%2069009%20Lyon&output=embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      style={{ border: 0 }}
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Espace bas */}
          <div className="py-4" />
        </div>
      </section>
    </main>
  );
}
