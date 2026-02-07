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
    <div>
      <div className="block-indicator" aria-hidden="true">Dashboard</div>
      <h2>📊 Tableau de bord</h2>
      <p>Total stagiaires : <b aria-live="polite">{stagiaires.length}</b></p>
      <p>En cours : <b aria-live="polite">{stagiaires.filter(s => s.statut === "En cours").length}</b></p>
      <p>Terminé : <b aria-live="polite">{stagiaires.filter(s => s.statut === "Terminé").length}</b></p>
      <p>Masculin : <b aria-live="polite">{stagiaires.filter(s => s.genre === "Masculin").length}</b></p>
      <p>Féminin : <b aria-live="polite">{stagiaires.filter(s => s.genre === "Féminin").length}</b></p>
      <p>Tunisienne : <b aria-live="polite">{stagiaires.filter(s => s.nationalite === "Tunisienne").length}</b></p>
      <p>Autres nationalités : <b aria-live="polite">{stagiaires.filter(s => s.nationalite !== "Tunisienne").length}</b></p>

      <div style={{ marginTop: 18 }}>
        <h3>📅 Stats par année</h3>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 }}>
          <label className="visually-hidden" htmlFor="dashboardYear">Année</label>
          <input id="dashboardYear" name="dashboardYear" type="number" min="1900" max="2100" placeholder="Année (YYYY)" value={dashboardYear} onChange={(e) => {
            setDashboardYear(e.target.value);
            setDashboardYearError('');
          }} className={`input ${dashboardYearError ? 'invalid' : ''}`} />
          <button type="button" className="btn-primary" onClick={() => {
            if (!/^[0-9]{4}$/.test(dashboardYear)) {
              setDashboardYearError('Année invalide (YYYY)');
              setDashboardStats(null);
            } else {
              setDashboardYearError('');
              setDashboardStats(computeStagiaireStatsForYear(dashboardYear));
            }
          }}>Afficher</button>
          <button type="button" className="btn-secondary" onClick={() => { setDashboardYear(''); setDashboardYearError(''); setDashboardStats(null); }}>Réinitialiser</button>
        </div>
        {dashboardYearError && <small className="error">{dashboardYearError}</small>}

        {uniqueYears && uniqueYears.length > 0 && (
          <div style={{ marginTop: 8 }}>
            <small>Années connues :</small>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
              {uniqueYears.map(y => (
                <button key={`year-${y}`} type="button" className="btn-secondary small" onClick={() => { setDashboardYear(String(y)); setDashboardStats(computeStagiaireStatsForYear(String(y))); }}>{y}</button>
              ))}
            </div>
          </div>
        )}

        {dashboardStats && (
          <div style={{ marginTop: 10 }} aria-live="polite">
            <p><b>Total pour {dashboardYear} :</b> {dashboardStats.total}</p>
            <p><b>En cours :</b> {dashboardStats.enCours}</p>
            <p><b>Terminé :</b> {dashboardStats.termine}</p>
            <p><b>Masculin :</b> {dashboardStats.masculin}</p>
            <p><b>Féminin :</b> {dashboardStats.feminin}</p>
            <p><b>Tunisienne :</b> {dashboardStats.tunisienne}</p>
            <p><b>Autres nationalités :</b> {dashboardStats.autresNationalites}</p>
            {requests.filter(r => r.reqAnnee === dashboardYear).length > 0 && (
              <div style={{ marginTop: 10 }}>
                <h4>Requêtes pour {dashboardYear} :</h4>
                {requests.filter(r => r.reqAnnee === dashboardYear).map((r, i) => (
                  <div key={`request-${i}`} style={{ marginBottom: 8 }}>
                    <p><b>Budget :</b> {r.reqBudget.toFixed(2)}</p>
                    <p><b>Durée :</b> {r.reqDuree} mois</p>
                    <p><b>Nombre demandé :</b> {r.reqNombre}</p>
                    <p><b>Stagiaires actuels :</b> {r.reqCount}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
