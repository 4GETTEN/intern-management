/**
 * Component for displaying the main dashboard with overall statistics and year-specific stats.
 * Shows total counts, gender distribution, nationality stats, and allows filtering by year with request details.
 * @param {Array} stagiaires - The list of trainees to display statistics for.
 * @param {string} dashboardYear - The selected year for detailed stats.
 * @param {Function} setDashboardYear - Function to update the selected year.
 * @param {string} dashboardYearError - Error message for invalid year input.
 * @param {Function} setDashboardYearError - Function to set year error.
 * @param {Object|null} dashboardStats - Computed stats for the selected year.
 * @param {Function} setDashboardStats - Function to set dashboard stats.
 * @param {Array} uniqueYears - List of unique years from trainee data.
 * @param {Function} computeStagiaireStatsForYear - Function to compute stats for a year.
 * @param {Array} requests - List of budget requests to display for the year.
 */
export default function Dashboard({ stagiaires, dashboardYear, setDashboardYear, dashboardYearError, setDashboardYearError, dashboardStats, setDashboardStats, uniqueYears, computeStagiaireStatsForYear, requests = [] }) {
  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-secondary-100 mb-4 slide-up">
          📊 Dashboard
        </h1>
        <p className="text-lg text-muted-600 dark:text-muted-400">
          Aperçu général des stagiaires et statistiques
        </p>
      </div>

      {/* Overall Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="stat-card">
          <div className="stat-number text-primary-600 dark:text-primary-400">{stagiaires.length}</div>
          <div className="stat-label">Total stagiaires</div>
        </div>
        <div className="stat-card">
          <div className="stat-number text-success-600 dark:text-success-400">{stagiaires.filter(s => s.statut === "En cours").length}</div>
          <div className="stat-label">En cours</div>
        </div>
        <div className="stat-card">
          <div className="stat-number text-warning-600 dark:text-warning-400">{stagiaires.filter(s => s.statut === "Terminé").length}</div>
          <div className="stat-label">Terminé</div>
        </div>
        <div className="stat-card">
          <div className="stat-number text-secondary-600 dark:text-secondary-400">{stagiaires.filter(s => s.nationalite !== "Tunisienne").length}</div>
          <div className="stat-label">Autres nationalités</div>
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-6 slide-up">👥 Répartition par genre</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-xl">
              <span className="text-secondary-700 dark:text-secondary-300 font-medium">Masculin</span>
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{stagiaires.filter(s => s.genre === "Masculin").length}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-xl">
              <span className="text-secondary-700 dark:text-secondary-300 font-medium">Féminin</span>
              <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">{stagiaires.filter(s => s.genre === "Féminin").length}</span>
            </div>
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-6 slide-up">🌍 Nationalités</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-xl">
              <span className="text-secondary-700 dark:text-secondary-300 font-medium">Tunisienne</span>
              <span className="text-2xl font-bold text-success-600 dark:text-success-400">{stagiaires.filter(s => s.nationalite === "Tunisienne").length}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-secondary-50 dark:bg-secondary-800/50 rounded-xl">
              <span className="text-secondary-700 dark:text-secondary-300 font-medium">Autres</span>
              <span className="text-2xl font-bold text-warning-600 dark:text-warning-400">{stagiaires.filter(s => s.nationalite !== "Tunisienne").length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Year-specific Stats */}
      <div className="card">
        <h3 className="text-2xl font-semibold text-secondary-900 dark:text-secondary-100 mb-8 slide-up">📅 Stats par année</h3>
        <div className="flex flex-wrap gap-6 items-end mb-8">
          <div className="flex-1 min-w-64">
            <label htmlFor="dashboardYear" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-3">Année</label>
            <input
              id="dashboardYear"
              name="dashboardYear"
              type="number"
              min="1900"
              max="2100"
              placeholder="Année (YYYY)"
              value={dashboardYear}
              onChange={(e) => {
                setDashboardYear(e.target.value);
                setDashboardYearError('');
              }}
              className="input-field"
            />
            {dashboardYearError && <p className="form-error">{dashboardYearError}</p>}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                if (!/^[0-9]{4}$/.test(dashboardYear)) {
                  setDashboardYearError('Année invalide (YYYY)');
                  setDashboardStats(null);
                } else {
                  setDashboardYearError('');
                  setDashboardStats(computeStagiaireStatsForYear(dashboardYear));
                }
              }}
              className="btn-primary"
            >
              Afficher
            </button>
            <button
              type="button"
              onClick={() => { setDashboardYear(''); setDashboardYearError(''); setDashboardStats(null); }}
              className="btn-outline"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {uniqueYears && uniqueYears.length > 0 && (
          <div className="mb-8">
            <p className="text-sm text-muted-600 dark:text-muted-400 mb-4 font-medium">Années connues :</p>
            <div className="flex flex-wrap gap-3">
              {uniqueYears.map(y => (
                <button
                  key={`year-${y}`}
                  type="button"
                  onClick={() => { setDashboardYear(String(y)); setDashboardStats(computeStagiaireStatsForYear(String(y))); }}
                  className="btn-secondary text-sm px-4 py-2 hover:scale-105 transition-transform"
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        )}

        {dashboardStats && (
          <div className="space-y-6 slide-up" aria-live="polite">
            <h4 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100">Résultats pour {dashboardYear}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="stat-card">
                <div className="stat-number text-primary-600 dark:text-primary-400">{dashboardStats.total}</div>
                <div className="stat-label">Total</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-success-600 dark:text-success-400">{dashboardStats.enCours}</div>
                <div className="stat-label">En cours</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-warning-600 dark:text-warning-400">{dashboardStats.termine}</div>
                <div className="stat-label">Terminé</div>
              </div>
              <div className="stat-card">
                <div className="stat-number text-secondary-600 dark:text-secondary-400">{dashboardStats.autresNationalites}</div>
                <div className="stat-label">Autres nat.</div>
              </div>
            </div>
            {requests.filter(r => r.reqAnnee === dashboardYear).length > 0 && (
              <div className="mt-8">
                <h5 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-6">Requêtes pour {dashboardYear}</h5>
                <div className="space-y-4">
                  {requests.filter(r => r.reqAnnee === dashboardYear).map((r, i) => (
                    <div key={`request-${i}`} className="p-6 bg-secondary-50 dark:bg-secondary-800/50 rounded-2xl border border-secondary-200 dark:border-secondary-700">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex justify-between">
                          <span className="font-medium text-secondary-700 dark:text-secondary-300">Budget:</span>
                          <span className="text-secondary-900 dark:text-secondary-100">{r.reqBudget.toFixed(2)} DT</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-secondary-700 dark:text-secondary-300">Durée:</span>
                          <span className="text-secondary-900 dark:text-secondary-100">{r.reqDuree} mois</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-secondary-700 dark:text-secondary-300">Nombre demandé:</span>
                          <span className="text-secondary-900 dark:text-secondary-100">{r.reqNombre}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-secondary-700 dark:text-secondary-300">Stagiaires actuels:</span>
                          <span className="text-secondary-900 dark:text-secondary-100">{r.reqCount}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
