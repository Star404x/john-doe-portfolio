export default function Legal() {
  return (
    <section className="py-5">
      <div className="container">
        <h1 className="h2 fw-semibold mb-4">Mentions légales</h1>

        <div className="accordion" id="legalAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header" id="h1">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1">
                Éditeur du site
              </button>
            </h2>
            <div id="c1" className="accordion-collapse collapse show" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                John Doe — 1 rue Exemple, 75000 Paris
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="h2">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c2">
                Hébergeur
              </button>
            </h2>
            <div id="c2" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                À compléter (nom + adresse de l’hébergeur).
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header" id="h3">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c3">
                Crédits
              </button>
            </h2>
            <div id="c3" className="accordion-collapse collapse" data-bs-parent="#legalAccordion">
              <div className="accordion-body">
                Images : Pixabay — Favicon : Flaticon
              </div>
            </div>
          </div>
        </div>

        <p className="text-secondary small mt-4">
          Cette page ne doit pas être indexée par les moteurs de recherche.
        </p>
      </div>
    </section>
  );
}
