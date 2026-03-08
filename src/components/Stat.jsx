/**
 * Component for displaying statistics and comparisons of trainees.
 * Allows comparing statistics between two years or multiple years with CSV export functionality.
 */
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
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-secondary-100 mb-4 slide-up">📊 Statistiques</h1>
        <p className="text-lg text-muted-600 dark:text-muted-400">Comparez les statistiques des stagiaires par année</p>
      </div>

      {/* Compare Two Years */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-6">Comparer deux années</h3>
        <form onSubmit={handleStatCompare} className="flex flex-wrap gap-4 items-end mb-6">
          <div className="flex-1 min-w-32">
            <label htmlFor="yearA" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Année A</label>
            <input
              id="yearA"
              name="yearA"
              type="number"
              min="1900"
              max="2100"
              placeholder="Année A"
              value={statForm.yearA}
              onChange={handleStatChange}
              className={`input-field ${statErrors.yearA ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            />
            {statErrors.yearA && <p className="form-error">{statErrors.yearA}</p>}
          </div>
          <div className="flex-1 min-w-32">
            <label htmlFor="yearB" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Année B</label>
            <input
              id="yearB"
              name="yearB"
              type="number"
              min="1900"
              max="2100"
              placeholder="Année B"
              value={statForm.yearB}
              onChange={handleStatChange}
              className={`input-field ${statErrors.yearB ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            />
            {statErrors.yearB && <p className="form-error">{statErrors.yearB}</p>}
          </div>
          <button type="submit" className="btn-primary">Comparer</button>
        </form>

        {statResult && (
          <div aria-live="polite">
            <h4 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-4">Résultats de comparaison</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card p-4 text-center">
                <h5 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-3">{statResult.yearA}</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Total:</span>
                    <span className="font-semibold">{statResult.statsA.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">En cours:</span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">{statResult.statsA.enCours}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Terminé:</span>
                    <span className="font-semibold text-success-600 dark:text-success-400">{statResult.statsA.termine}</span>
                  </div>
                </div>
              </div>
              <div className="glass-card p-4 text-center">
                <h5 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-3">{statResult.yearB}</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Total:</span>
                    <span className="font-semibold">{statResult.statsB.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">En cours:</span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">{statResult.statsB.enCours}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Terminé:</span>
                    <span className="font-semibold text-success-600 dark:text-success-400">{statResult.statsB.termine}</span>
                  </div>
                </div>
              </div>
              <div className="glass-card p-4 text-center">
                <h5 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-3">Différence ({statResult.yearB} - {statResult.yearA})</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Total:</span>
                    <span className={`font-semibold ${statResult.diff.total > 0 ? 'text-success-600 dark:text-success-400' : statResult.diff.total < 0 ? 'text-danger-600 dark:text-danger-400' : ''}`}>
                      {statResult.diff.total > 0 ? '+' : ''}{statResult.diff.total}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">En cours:</span>
                    <span className={`font-semibold ${statResult.diff.enCours > 0 ? 'text-success-600 dark:text-success-400' : statResult.diff.enCours < 0 ? 'text-danger-600 dark:text-danger-400' : ''}`}>
                      {statResult.diff.enCours > 0 ? '+' : ''}{statResult.diff.enCours}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-600 dark:text-secondary-400">Terminé:</span>
                    <span className={`font-semibold ${statResult.diff.termine > 0 ? 'text-success-600 dark:text-success-400' : statResult.diff.termine < 0 ? 'text-danger-600 dark:text-danger-400' : ''}`}>
                      {statResult.diff.termine > 0 ? '+' : ''}{statResult.diff.termine}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Compare Multiple Years */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold text-secondary-900 dark:text-secondary-100 mb-6">Comparer plusieurs années</h3>

        <div className="mb-6">
          <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-3">
            Années sélectionnées: <span className="font-medium text-secondary-900 dark:text-secondary-100">{selectedYears.join(', ') || 'Aucune'}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStatCompareMultiple}
              disabled={selectedYears.length < 2}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Comparer sélection
            </button>
            <button type="button" onClick={clearMultiSelection} className="btn-secondary">Effacer sélection</button>
            {multiResult && <button type="button" onClick={exportMultiCSV} className="btn-secondary">Exporter CSV</button>}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-3">Sélectionnez les années à comparer:</p>
          <div className="flex flex-wrap gap-2">
            {uniqueYears.map(year => (
              <button
                key={year}
                type="button"
                onClick={() => toggleYearSelection(year)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  selectedYears.includes(year)
                    ? 'bg-secondary-900 dark:bg-secondary-100 text-white dark:text-secondary-900 shadow-md'
                    : 'bg-secondary-100 dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100 hover:bg-secondary-200 dark:hover:bg-secondary-700'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {multiResult && (
          <div aria-live="polite">
            <h4 className="text-lg font-semibold text-secondary-900 dark:text-secondary-100 mb-4">Résultats multi-années</h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-secondary-200 dark:border-secondary-700">
                    <th className="text-left py-3 px-4 font-semibold text-secondary-900 dark:text-secondary-100">Année</th>
                    <th className="text-left py-3 px-4 font-semibold text-secondary-900 dark:text-secondary-100">Total</th>
                    <th className="text-left py-3 px-4 font-semibold text-secondary-900 dark:text-secondary-100">En cours</th>
                    <th className="text-left py-3 px-4 font-semibold text-secondary-900 dark:text-secondary-100">Terminé</th>
                  </tr>
                </thead>
                <tbody>
                  {multiResult.map(r => (
                    <tr key={`multi-${r.year}`} className="border-b border-secondary-100 dark:border-secondary-800 hover:bg-secondary-50 dark:hover:bg-secondary-800/50">
                      <td className="py-3 px-4 font-medium text-secondary-900 dark:text-secondary-100">{r.year}</td>
                      <td className="py-3 px-4 text-secondary-700 dark:text-secondary-300">{r.stats.total}</td>
                      <td className="py-3 px-4 text-secondary-700 dark:text-secondary-300">{r.stats.enCours}</td>
                      <td className="py-3 px-4 text-secondary-700 dark:text-secondary-300">{r.stats.termine}</td>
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
