import { useEffect } from "react";

export default function Legal() {
  // Empêcher l'indexation (cahier des charges)
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, []);

  return (
    <main className="page-content">
      <section className="py-5 bg-white">
        <div className="container">
          {/* Titre */}
          <header className="text-center mb-4">
            <h1 className="display-6 fw-bold mb-3">Mentions légales</h1>
            <div className="mx-auto banner-line" />
          </header>

          {/* Accordion */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <div className="accordion" id="legalAccordion">
                {/* Éditeur du site */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingEditor">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseEditor"
                      aria-expanded="true"
                      aria-controls="collapseEditor"
                    >
                      Éditeur du site
                    </button>
                  </h2>

                  <div
                    id="collapseEditor"
                    className="accordion-collapse collapse show"
                    aria-labelledby="headingEditor"
                    data-bs-parent="#legalAccordion"
                  >
                    <div className="accordion-body">
                      <h3 className="h4 fw-bold mb-3">John Doe</h3>

                      <div className="d-flex align-items-start gap-2 mb-2">
                        <i className="bi bi-geo-alt" aria-hidden="true" />
                        <span>40 rue Laure Diebold</span>
                      </div>

                      <div className="d-flex align-items-start gap-2 mb-2">
                        <i className="bi bi-geo" aria-hidden="true" />
                        <span>69009 Lyon, France</span>
                      </div>

                      <div className="d-flex align-items-start gap-2 mb-2">
                        <i className="bi bi-phone" aria-hidden="true" />
                        <span>10 20 30 40 50</span>
                      </div>

                      <div className="d-flex align-items-start gap-2">
                        <i className="bi bi-envelope" aria-hidden="true" />
                        <span>john.doe@gmail.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hébergeur */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingHost">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseHost"
                      aria-expanded="false"
                      aria-controls="collapseHost"
                    >
                      Hébergeur
                    </button>
                  </h2>

                  <div
                    id="collapseHost"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingHost"
                    data-bs-parent="#legalAccordion"
                  >
                    <div className="accordion-body">
                      <h3 className="h4 fw-bold mb-2">alwaysdata</h3>
                      <p className="mb-2">
                        91 Rue du Faubourg Saint-Honoré, 75008 Paris
                      </p>

                      <div className="d-flex align-items-center gap-2">
                        <i className="bi bi-globe" aria-hidden="true" />
                        <a
                          href="https://www.alwaysdata.com"
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                        >
                          www.alwaysdata.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Crédits */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingCredits">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseCredits"
                      aria-expanded="false"
                      aria-controls="collapseCredits"
                    >
                      Crédits
                    </button>
                  </h2>

                  <div
                    id="collapseCredits"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingCredits"
                    data-bs-parent="#legalAccordion"
                  >
                    <div className="accordion-body">
                      <h3 className="h4 fw-bold mb-3">Crédits</h3>

                      <p className="mb-2">
                        Ce site a été réalisé par John Doe, étudiant au{" "}
                        <a
                          href="https://www.centre-europeen-formation.fr/"
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                        >
                          Centre Européen de formation
                        </a>
                        .
                      </p>

                      <p className="mb-2">
                        <em>
                          Les images utilisées sur ce site sont libres de droits et ont
                          été obtenues sur le site{" "}
                          <a
                            href="https://pixabay.com/fr/"
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                          >
                            Pixabay
                          </a>
                        </em>
                        .
                      </p>

                      <p className="mb-0">
                        <em>
                          La favicon de ce site a été fournie par{" "}
                          <a
                            href="https://www.flaticon.com/"
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                          >
                            John doe Icons erstellt von Freepik - Flaticon
                          </a>
                        </em>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted small mt-3">
                Cette page ne doit pas être indexée par les moteurs de recherche.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
