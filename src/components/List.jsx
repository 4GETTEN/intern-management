
import { memo } from 'react';

/**
 * Component for displaying and managing the list of trainees.
 * Provides search functionality by various fields, edit and delete actions, and CSV export.
 */
const List = memo(function List({
  filteredStagiaires,
  searchTerm,
  setSearchTerm,
  searchField,
  setSearchField,
  handleEdit,
  handleDelete,
  downloadCSV
}) {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">📋 Liste des stagiaires</h2>
        <p className="text-secondary-600 dark:text-secondary-400">Gérez et consultez tous les stagiaires enregistrés</p>
      </div>

      {/* Search Section */}
      <div className="glass-card p-6">
        <div className="flex flex-wrap gap-4 items-end mb-4">
          <div className="flex-1 min-w-48">
            <label htmlFor="searchField" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Champ de recherche</label>
            <select
              id="searchField"
              value={searchField}
              onChange={(e) => setSearchField(e.target.value)}
              className="input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center"
            >
              <option value="nom">Nom</option>
              <option value="prenom">Prénom</option>
              <option value="nationalite">Nationalité</option>
              <option value="mobile">Mobile</option>
              <option value="numeroPiece">Pièce ID</option>
              <option value="institut">Institut</option>
              <option value="departement">Département</option>
              <option value="statut">Statut</option>
            </select>
          </div>
          <div className="flex-1 min-w-64">
            <label htmlFor="searchTerm" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Recherche</label>
            <input
              id="searchTerm"
              type="text"
              placeholder={`Rechercher par ${searchField}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
          <button type="button" onClick={downloadCSV} className="btn-secondary">Exporter CSV</button>
        </div>
        <div className="text-sm text-secondary-600 dark:text-secondary-400">
          {filteredStagiaires.length} résultat{filteredStagiaires.length !== 1 ? 's' : ''} trouvé{filteredStagiaires.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="table">
            <thead className="table-header">
              <tr>
                <th className="table-header">Nom</th>
                <th className="table-header">Prénom</th>
                <th className="table-header">Email</th>
                <th className="table-header">Nationalité</th>
                <th className="table-header">Mobile</th>
                <th className="table-header">Pièce ID</th>
                <th className="table-header">Institut</th>
                <th className="table-header">Date début</th>
                <th className="table-header">Date fin</th>
                <th className="table-header">Jours</th>
                <th className="table-header">Mois</th>
                <th className="table-header">Département</th>
                <th className="table-header">Statut</th>
                <th className="table-header">Mot de passe</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStagiaires.map((s) => (
                <tr key={s._id} className="table-body">
                  <td className="table-body font-medium text-secondary-900 dark:text-secondary-100">{s.nom}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.prenom}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.email}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.nationalite}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.mobile}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.numeroPiece}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.institut}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.dateStart || ''}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.dateEnd || ''}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.numberDays || ''}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.numberMonths || ''}</td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.departement}</td>
                  <td className="table-body">
                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${
                      s.statut === 'En cours'
                        ? 'bg-success-100 text-success-800 dark:bg-success-900/20 dark:text-success-400'
                        : 'bg-warning-100 text-warning-800 dark:bg-warning-900/20 dark:text-warning-400'
                    }`}>
                      {s.statut}
                    </span>
                  </td>
                  <td className="table-body text-secondary-700 dark:text-secondary-300">{s.password}</td>
                  <td className="table-body">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleEdit(s._id)}
                        className="btn-secondary text-sm px-4 py-2"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s._id)}
                        className="btn-destructive text-sm px-4 py-2"
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});

export default List;
