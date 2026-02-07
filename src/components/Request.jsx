/**
 * Component for submitting and managing budget requests for trainees.
 * Allows users to input request details, submit them, and view/manage a history of requests in a table.
 * @param {Object} requestForm - The form state for the request input fields.
 * @param {Object} requestErrors - Error messages for form validation.
 * @param {Array} requests - List of submitted requests to display in history.
 * @param {Function} setRequests - Function to update the requests list.
 * @param {Function} handleRequestSubmit - Function to handle form submission.
 * @param {Function} handleRequestChange - Function to handle input changes.
 */
export default function Request({ requestForm, requestErrors, requests, setRequests, handleRequestSubmit, handleRequestChange }) {
  return (
    <div>
      <div className="block-indicator" aria-hidden="true">Requête</div>
      <h2>📝 Requête personnelle</h2>
      <form onSubmit={handleRequestSubmit} className="form">
        <div>
          <label htmlFor="budget">Budget *</label>
          <input id="budget" name="budget" type="number" min="0" step="0.01" placeholder="Budget" value={requestForm.budget} onChange={handleRequestChange} className={`input ${requestErrors.budget ? 'invalid' : ''}`} />
          {requestErrors.budget && <small className="error">{requestErrors.budget}</small>}
        </div>
        <div>
          <label htmlFor="duree">Durée (mois) *</label>
          <input id="duree" name="duree" type="number" min="1" placeholder="Durée en mois" value={requestForm.duree} onChange={handleRequestChange} className={`input ${requestErrors.duree ? 'invalid' : ''}`} />
          {requestErrors.duree && <small className="error">{requestErrors.duree}</small>}
        </div>
        <div>
          <label htmlFor="nombre">Nombre de stagiaires *</label>
          <input id="nombre" name="nombre" type="number" min="1" placeholder="Nombre de stagiaires" value={requestForm.nombre} onChange={handleRequestChange} className={`input ${requestErrors.nombre ? 'invalid' : ''}`} />
          {requestErrors.nombre && <small className="error">{requestErrors.nombre}</small>}
        </div>
        <div>
          <label htmlFor="annee">Année *</label>
          <input id="annee" name="annee" type="number" min="1900" max="2100" placeholder="Année (YYYY)" value={requestForm.annee} onChange={handleRequestChange} className={`input ${requestErrors.annee ? 'invalid' : ''}`} />
          {requestErrors.annee && <small className="error">{requestErrors.annee}</small>}
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 16 }}>
          <button type="submit" className="btn-primary">Soumettre</button>
        </div>
      </form>

      {requests.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <h3>Historique des requêtes</h3>
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Budget</th>
                  <th>Durée</th>
                  <th>Nombre</th>
                  <th>Année</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r, i) => (
                  <tr key={`request-${i}`}>
                    <td>{(r.reqBudget || 0).toFixed(2)}</td>
                    <td>{r.reqDuree || 0}</td>
                    <td>{r.reqNombre || 0}</td>
                    <td>{r.reqAnnee || ''}</td>
                    <td>
                      <button type="button" className="nav-button" onClick={() => setRequests(requests.filter((_, idx) => idx !== i))}>Supprimer</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
