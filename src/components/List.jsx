
/**
 * Component for displaying and managing the list of trainees.
 * Provides search functionality by various fields, edit and delete actions, and CSV export.
 */
export default function List({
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
    <div>
      <div className="block-indicator" aria-hidden="true">Liste</div>
      <h2>📋 Liste des stagiaires</h2>

      <div className="search-container">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
          <select
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
            className="select"
            style={{ minWidth: '120px', maxWidth: '140px' }}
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
          <input
            type="text"
            placeholder={`Rechercher par ${searchField}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            style={{ minWidth: '400px', flex: 1 }}
          />
          <button type="button" className="nav-button" onClick={downloadCSV}>Exporter CSV</button>
        </div>
        <div className="search-results-count">
          {filteredStagiaires.length} résultat{filteredStagiaires.length !== 1 ? 's' : ''} trouvé{filteredStagiaires.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Nationalité</th>
              <th>Mobile</th>
              <th>Pièce ID</th>
              <th>Institut</th>
              <th>Date début</th>
              <th>Date fin</th>
              <th>Jours</th>
              <th>Mois</th>
              <th>Département</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStagiaires.map((s) => (
              <tr key={s.id}>
                <td>{s.nom}</td>
                <td>{s.prenom}</td>
                <td>{s.nationalite}</td>
                <td>{s.mobile}</td>
                <td>{s.numeroPiece}</td>
                <td>{s.institut}</td>
                <td>{s.dateStart || ''}</td>
                <td>{s.dateEnd || ''}</td>
                <td>{s.numberDays || ''}</td>
                <td>{s.numberMonths || ''}</td>
                <td>{s.departement}</td>
                <td>{s.statut}</td>
                <td>
                  <button type="button" className="nav-button" onClick={() => handleEdit(s.id)} style={{ marginRight: 4 }}>Modifier</button>
                  <button type="button" className="nav-button" onClick={() => handleDelete(s.id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
