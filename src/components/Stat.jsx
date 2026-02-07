/**
 * Component for displaying statistics and comparisons of trainees.
 * Allows comparing statistics between two years or multiple years with CSV export functionality.
 */
export default function Stat({
  statForm,
  statErrors,
  statResult,
  selectedYears,
  multiResult,
  uniqueYears,
  handleStatCompare,
  handleStatChange,
  handleStatCompareMultiple,
  clearMultiSelection,
  toggleYearSelection,
  exportMultiCSV
}) {
  return (
    <div>
      <div className="block-indicator" aria-hidden="true">Stat</div>
      <h2>📊 Statistiques</h2>

      <div style={{ marginBottom: 24 }}>
        <h3>Comparer deux années</h3>
        <form onSubmit={handleStatCompare} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
          <div>
            <label className="visually-hidden" htmlFor="yearA">Année A</label>
            <input id="yearA" name="yearA" type="number" min="1900" max="2100" placeholder="Année A" value={statForm.yearA} onChange={handleStatChange} className={`input ${statErrors.yearA ? 'invalid' : ''}`} />
            {statErrors.yearA && <small className="error">{statErrors.yearA}</small>}
          </div>
          <div>
            <label className="visually-hidden" htmlFor="yearB">Année B</label>
            <input id="yearB" name="yearB" type="number" min="1900" max="2100" placeholder="Année B" value={statForm.yearB} onChange={handleStatChange} className={`input ${statErrors.yearB ? 'invalid' : ''}`} />
            {statErrors.yearB && <small className="error">{statErrors.yearB}</small>}
          </div>
          <button type="submit" className="nav-button">Comparer</button>
        </form>

        {statResult && (
          <div style={{ marginTop: 16 }} aria-live="polite">
            <h4>Résultats de comparaison</h4>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div className="stat-box">
                <h5>{statResult.yearA}</h5>
                <p>Total: {statResult.statsA.total}</p>
                <p>En cours: {statResult.statsA.enCours}</p>
                <p>Terminé: {statResult.statsA.termine}</p>
              </div>
              <div className="stat-box">
                <h5>{statResult.yearB}</h5>
                <p>Total: {statResult.statsB.total}</p>
                <p>En cours: {statResult.statsB.enCours}</p>
                <p>Terminé: {statResult.statsB.termine}</p>
              </div>
              <div className="stat-box">
                <h5>Différence ({statResult.yearB} - {statResult.yearA})</h5>
                <p>Total: {statResult.diff.total > 0 ? '+' : ''}{statResult.diff.total}</p>
                <p>En cours: {statResult.diff.enCours > 0 ? '+' : ''}{statResult.diff.enCours}</p>
                <p>Terminé: {statResult.diff.termine > 0 ? '+' : ''}{statResult.diff.termine}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div>
        <h3>Comparer plusieurs années</h3>
        <div style={{ marginBottom: 16 }}>
          <p>Années sélectionnées: {selectedYears.join(', ') || 'Aucune'}</p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            <button type="button" className="nav-button" onClick={handleStatCompareMultiple} disabled={selectedYears.length < 2}>Comparer sélection</button>
            <button type="button" className="nav-button" onClick={clearMultiSelection}>Effacer sélection</button>
            {multiResult && <button type="button" className="nav-button" onClick={exportMultiCSV}>Exporter CSV</button>}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {uniqueYears.map(year => (
            <button
              key={year}
              type="button"
              className={`nav-button small ${selectedYears.includes(year) ? 'active' : ''}`}
              onClick={() => toggleYearSelection(year)}
            >
              {year}
            </button>
          ))}
        </div>

        {multiResult && (
          <div style={{ marginTop: 16 }} aria-live="polite">
            <h4>Résultats multi-années</h4>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Année</th>
                    <th>Total</th>
                    <th>En cours</th>
                    <th>Terminé</th>
                  </tr>
                </thead>
                <tbody>
                  {multiResult.map(r => (
                    <tr key={`multi-${r.year}`}>
                      <td>{r.year}</td>
                      <td>{r.stats.total}</td>
                      <td>{r.stats.enCours}</td>
                      <td>{r.stats.termine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
