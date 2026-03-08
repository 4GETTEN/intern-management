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
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">📝 Nouvelle requête</h2>
        <p className="text-slate-600 dark:text-slate-400">Soumettez une demande de budget pour de nouveaux stagiaires</p>
      </div>

      {/* Request Form */}
      <div className="glass-card p-8">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-6">Détails de la requête</h3>
        <form onSubmit={handleRequestSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Budget *</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 dark:text-slate-400 text-sm">DT</span>
                <input
                  id="budget"
                  name="budget"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={requestForm.budget}
                  onChange={handleRequestChange}
                  className={`input-field pl-12 ${requestErrors.budget ? 'border-red-500 focus:ring-red-500' : ''}`}
                />
              </div>
              {requestErrors.budget && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{requestErrors.budget}</p>}
            </div>
            <div>
              <label htmlFor="duree" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Durée (mois) *</label>
              <div className="relative">
                <input
                  id="duree"
                  name="duree"
                  type="number"
                  min="1"
                  placeholder="Durée en mois"
                  value={requestForm.duree}
                  onChange={handleRequestChange}
                  className={`input-field ${requestErrors.duree ? 'border-red-500 focus:ring-red-500' : ''}`}
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 dark:text-slate-400 text-sm">mois</span>
              </div>
              {requestErrors.duree && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{requestErrors.duree}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nombre de stagiaires *</label>
              <input
                id="nombre"
                name="nombre"
                type="number"
                min="1"
                placeholder="Nombre de stagiaires"
                value={requestForm.nombre}
                onChange={handleRequestChange}
                className={`input-field ${requestErrors.nombre ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {requestErrors.nombre && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{requestErrors.nombre}</p>}
            </div>
            <div>
              <label htmlFor="annee" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Année *</label>
              <input
                id="annee"
                name="annee"
                type="number"
                min="1900"
                max="2100"
                placeholder="Année (YYYY)"
                value={requestForm.annee}
                onChange={handleRequestChange}
                className={`input-field ${requestErrors.annee ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {requestErrors.annee && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{requestErrors.annee}</p>}
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" className="btn-primary">Soumettre la requête</button>
          </div>
        </form>
      </div>

      {/* Requests History */}
      {requests.length > 0 && (
        <div className="card">
          <h3 className="text-2xl font-semibold text-secondary-900 dark:text-secondary-100 mb-8 slide-up">Historique des requêtes</h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead className="table-header">
                <tr>
                  <th className="table-header">Budget (DT)</th>
                  <th className="table-header">Durée</th>
                  <th className="table-header">Nombre</th>
                  <th className="table-header">Année</th>
                  <th className="table-header">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r, i) => (
                  <tr key={`request-${i}`} className="table-body">
                    <td className="table-body font-medium text-secondary-900 dark:text-secondary-100">{(r.reqBudget || 0).toFixed(2)}</td>
                    <td className="table-body text-secondary-700 dark:text-secondary-300">{r.reqDuree || 0} mois</td>
                    <td className="table-body text-secondary-700 dark:text-secondary-300">{r.reqNombre || 0}</td>
                    <td className="table-body text-secondary-700 dark:text-secondary-300">{r.reqAnnee || ''}</td>
                    <td className="table-body">
                      <button
                        type="button"
                        onClick={() => setRequests(requests.filter((_, idx) => idx !== i))}
                        className="btn-destructive text-sm px-4 py-2"
                      >
                        Supprimer
                      </button>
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
