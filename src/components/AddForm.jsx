/**
 * Component for adding or editing a trainee (stagiaire).
 * Provides a form with fields for personal information, contact details, and training period.
 * Handles both creation of new trainees and editing existing ones.
 */
export default function AddForm({ form, setForm, errors, setErrors, handleChange, handleSubmit, editingId, setEditingId }) {
  return (
    <div>
      <div className="block-indicator" aria-hidden="true">Ajouter</div>
      <h2>{editingId ? '✏️ Modifier stagiaire' : '➕ Ajouter un stagiaire'}</h2>
      <form onSubmit={handleSubmit} className="form">
        <div>
          <label htmlFor="nom">Nom *</label>
          <input id="nom" name="nom" type="text" placeholder="Nom" value={form.nom} onChange={handleChange} className={`input ${errors.nom ? 'invalid' : ''}`} required />
          {errors.nom && <small className="error">{errors.nom}</small>}
        </div>
        <div>
          <label htmlFor="prenom">Prénom *</label>
          <input id="prenom" name="prenom" type="text" placeholder="Prénom" value={form.prenom} onChange={handleChange} className={`input ${errors.prenom ? 'invalid' : ''}`} required />
          {errors.prenom && <small className="error">{errors.prenom}</small>}
        </div>
        <div>
          <label htmlFor="genre">Gender *</label>
          <select id="genre" name="genre" value={form.genre} onChange={handleChange} className={`select ${errors.genre ? 'invalid' : ''}`} required>
            <option value="Masculin">Masculin</option>
            <option value="Féminin">Féminin</option>
          </select>
          {errors.genre && <small className="error">{errors.genre}</small>}
        </div>
        <div>
          <label htmlFor="nationalite">Nationalité *</label>
          <select id="nationalite" name="nationalite" value={form.nationalite} onChange={handleChange} className={`select ${errors.nationalite ? 'invalid' : ''}`} required>
            <option value="Tunisienne">Tunisienne</option>
            <option value="Française">Française</option>
            <option value="Algérienne">Algérienne</option>
            <option value="Marocaine">Marocaine</option>
            <option value="Libyenne">Libyenne</option>
            <option value="Égyptienne">Égyptienne</option>
            <option value="Sénégalaise">Sénégalaise</option>
            <option value="Malienne">Malienne</option>
            <option value="Ivoirienne">Ivoirienne</option>
            <option value="Camerounaise">Camerounaise</option>
            <option value="Gabonaise">Gabonaise</option>
            <option value="Congolaise">Congolaise</option>
            <option value="RDC">RDC (République Démocratique du Congo)</option>
            <option value="Nigériane">Nigériane</option>
            <option value="Sud-africaine">Sud-africaine</option>
            <option value="Autre">Autre</option>
          </select>
          {errors.nationalite && <small className="error">{errors.nationalite}</small>}
          {form.nationalite === "Autre" && (
            <input
              type="text"
              name="customNationalite"
              value={form.customNationalite}
              onChange={handleChange}
              placeholder="Entrez votre nationalité"
              className={`input ${errors.customNationalite ? 'invalid' : ''}`}
              required
            />
          )}
          {errors.customNationalite && <small className="error">{errors.customNationalite}</small>}
        </div>
        <div>
          <label htmlFor="mobile">Mobile *</label>
          <input id="mobile" name="mobile" type="text" placeholder="Mobile (8 chiffres)" value={form.mobile} onChange={handleChange} className={`input ${errors.mobile ? 'invalid' : ''}`} required maxLength="8" pattern="[0-9]{8}" />
          {errors.mobile && <small className="error">{errors.mobile}</small>}
        </div>
        <div>
          <label htmlFor="numeroPiece">Numéro pièce ID *</label>
          <input id="numeroPiece" name="numeroPiece" type="text" placeholder="Numéro pièce ID (8 chiffres)" value={form.numeroPiece} onChange={handleChange} className={`input ${errors.numeroPiece ? 'invalid' : ''}`} required maxLength="8" pattern="[0-9]{8}" />
          {errors.numeroPiece && <small className="error">{errors.numeroPiece}</small>}
        </div>
        <div>
          <label htmlFor="institut">Institut *</label>
          <input id="institut" name="institut" type="text" placeholder="Institut" value={form.institut} onChange={handleChange} className={`input ${errors.institut ? 'invalid' : ''}`} required />
          {errors.institut && <small className="error">{errors.institut}</small>}
        </div>
        <div>
          <label htmlFor="departement">Département *</label>
          <select id="departement" name="departement" value={form.departement} onChange={handleChange} className={`select ${errors.departement ? 'invalid' : ''}`} required>
            <option value="Informatique">Informatique</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
            <option value="RH">RH</option>
            <option value="Autre">Autre</option>
          </select>
          {errors.departement && <small className="error">{errors.departement}</small>}
          {form.departement === "Autre" && (
            <input
              type="text"
              name="customDepartement"
              value={form.customDepartement}
              onChange={handleChange}
              placeholder="Entrez votre département"
              className={`input ${errors.customDepartement ? 'invalid' : ''}`}
              required
            />
          )}
          {errors.customDepartement && <small className="error">{errors.customDepartement}</small>}
        </div>
        <div>
          <label htmlFor="statut">Statut *</label>
          <select id="statut" name="statut" value={form.statut} onChange={handleChange} className={`select ${errors.statut ? 'invalid' : ''}`} required>
            <option value="En cours">En cours</option>
            <option value="Terminé">Terminé</option>
          </select>
          {errors.statut && <small className="error">{errors.statut}</small>}
        </div>
        <div>
          <label htmlFor="dateStart">Date début *</label>
          <input id="dateStart" name="dateStart" type="date" value={form.dateStart} onChange={handleChange} className={`input ${errors.dateStart ? 'invalid' : ''}`} required />
          {errors.dateStart && <small className="error">{errors.dateStart}</small>}
        </div>
        <div>
          <label htmlFor="dateEnd">Date fin *</label>
          <input id="dateEnd" name="dateEnd" type="date" value={form.dateEnd} onChange={handleChange} className={`input ${errors.dateEnd ? 'invalid' : ''}`} required />
          {errors.dateEnd && <small className="error">{errors.dateEnd}</small>}
        </div>
        {errors.dateRange && <small className="error">{errors.dateRange}</small>}
        <div>
          <label htmlFor="numberDays">Jours (calculé)</label>
          <input id="numberDays" name="numberDays" type="number" placeholder="Jours" value={form.numberDays} onChange={handleChange} className="input" readOnly />
        </div>
        <div>
          <label htmlFor="numberMonths">Mois (calculé)</label>
          <input id="numberMonths" name="numberMonths" type="number" placeholder="Mois" value={form.numberMonths} onChange={handleChange} className="input" readOnly />
        </div>
        <div>
          <label htmlFor="password">Mot de passe</label>
          <input id="password" name="password" type="password" placeholder="Mot de passe" value={form.password} onChange={handleChange} className="input" />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="submit" className="nav-button" disabled={!form.nom || !form.prenom || !form.genre || !form.nationalite || !form.mobile || !form.numeroPiece || !form.institut || !form.departement || !form.dateStart || !form.dateEnd}>
            {editingId ? 'Modifier' : 'Ajouter'}
          </button>
          {editingId && (
            <button type="button" className="nav-button" onClick={() => {
              setEditingId(null);
              setForm({ nom: '', prenom: '', genre: '', departement: '', statut: 'En cours', nationalite: '', mobile: '', numeroPiece: '', institut: '', dateStart: '', dateEnd: '', numberDays: '', numberMonths: '' });
              setErrors({});
            }}>
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
