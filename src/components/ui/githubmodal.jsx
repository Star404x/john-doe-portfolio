import { useEffect, useState } from "react";

export default function GithubModal() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const res = await fetch("https://api.github.com/users/github-john-doe");
        if (!res.ok) throw new Error("Impossible de charger le profil GitHub.");
        const data = await res.json();
        if (!ignore) setProfile(data);
      } catch (e) {
        if (!ignore) setError(e.message || "Erreur inconnue");
      }
    }

    load();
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
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title h5" id="githubModalLabel">
              Profil GitHub
            </h2>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Fermer"
            />
          </div>

          <div className="modal-body">
            {error && <div className="alert alert-danger">{error}</div>}

            {!error && !profile && (
              <div className="d-flex align-items-center gap-2">
                <div className="spinner-border" role="status" aria-hidden="true" />
                <span>Chargement…</span>
              </div>
            )}

            {profile && (
              <div className="d-flex gap-3 align-items-start">
                <img
                  src={profile.avatar_url}
                  alt={`Avatar de ${profile.login}`}
                  width="72"
                  height="72"
                  className="rounded-circle"
                />
                <div>
                  <p className="mb-1 fw-semibold">
                    {profile.name || profile.login}
                  </p>
                  {profile.bio && <p className="mb-2">{profile.bio}</p>}
                  <ul className="list-unstyled mb-0 small">
                    <li><strong>Repos :</strong> {profile.public_repos}</li>
                    <li><strong>Followers :</strong> {profile.followers}</li>
                    <li><strong>Following :</strong> {profile.following}</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            {profile?.html_url && (
              <a
                className="btn btn-outline-dark"
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                Voir sur GitHub
              </a>
            )}
            <button type="button" className="btn btn-dark" data-bs-dismiss="modal">
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
