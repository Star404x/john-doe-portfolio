import { useEffect, useState } from "react";

const GITHUB_USERNAME = "octocat"; // <-- Mets TON username GitHub ici

export default function GithubModal() {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      try {
        setStatus("loading");
        setError("");

        const res = await fetch("https://api.github.com/users/github-john-doe");
        if (!res.ok) throw new Error("Impossible de charger le profil GitHub.");

        const data = await res.json();
        if (ignore) return;

        setProfile(data);
        setStatus("success");
      } catch (e) {
        if (ignore) return;
        setError(e?.message || "Erreur inconnue");
        setStatus("error");
      }
    }

    loadProfile();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div
      className="modal fade"
      id="githubModal"
      tabIndex="-1"
      aria-labelledby="githubModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content bg-dark text-light">
          <div className="modal-header border-secondary">
            <h2 className="modal-title h5" id="githubModalLabel">
              Mon profil GitHub
            </h2>

            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Fermer la modale"
            />
          </div>

          <div className="modal-body">
            {status === "error" && (
              <div className="alert alert-danger mb-0">{error}</div>
            )}

            {status === "loading" && (
              <div className="d-flex align-items-center gap-2">
                <div className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                <span>Chargement…</span>
              </div>
            )}

            {status === "success" && profile && (
              <div className="row g-4 align-items-start">
                {/* Avatar */}
                <div className="col-12 col-md-5 text-center">
                  <img
                    src={profile.avatar_url}
                    alt={`Avatar de ${profile.login}`}
                    className="img-fluid rounded"
                    style={{ maxHeight: 320, objectFit: "cover" }}
                    loading="lazy"
                  />
                </div>

                {/* Infos */}
                <div className="col-12 col-md-7">
                  {/* Nom + lien */}
                  <div className="mb-3">
                    <i className="bi bi-person me-2" aria-hidden="true" />
                    <a
                      href={profile.html_url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="link-light fw-semibold text-decoration-underline"
                    >
                      {profile.name || profile.login}
                    </a>
                  </div>

                  {/* Localisation */}
                  <div className="mb-3">
                    <i className="bi bi-geo-alt me-2" aria-hidden="true" />
                    <span className="text-secondary">
                      {profile.location || "—"}
                    </span>
                  </div>

                  {/* Bio */}
                  <div className="mb-3">
                    <i className="bi bi-card-text me-2" aria-hidden="true" />
                    <span className="text-secondary">
                      {profile.bio || "—"}
                    </span>
                  </div>

                  <hr className="border-secondary" />

                  {/* Stats */}
                  <div className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-box me-1" aria-hidden="true" />
                    <span className="text-secondary">Repositories :</span>
                    <span className="fw-semibold">{profile.public_repos}</span>
                  </div>

                  <div className="mb-2 d-flex align-items-center gap-2">
                    <i className="bi bi-people me-1" aria-hidden="true" />
                    <span className="text-secondary">Followers :</span>
                    <span className="fw-semibold">{profile.followers}</span>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-person-plus me-1" aria-hidden="true" />
                    <span className="text-secondary">Following :</span>
                    <span className="fw-semibold">{profile.following}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer border-secondary">
            {profile?.html_url && (
              <a
                className="btn btn-outline-light"
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                Voir sur GitHub
              </a>
            )}

            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
