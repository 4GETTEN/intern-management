/**
 * Component for adding or editing a trainee (stagiaire).
 * Provides a form with fields for personal information, contact details, and training period.
 * Handles both creation of new trainees and editing existing ones.
 */
export default function AddForm({ form, setForm, errors, setErrors, handleChange, handleSubmit, editingId, setEditingId }) {
  return (
    <div className="max-w-4xl mx-auto fade-in">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-secondary-100 mb-4 slide-up">
          {editingId ? '✏️ Modifier stagiaire' : '➕ Ajouter un stagiaire'}
        </h1>
        <p className="text-lg text-muted-600 dark:text-muted-400">
          {editingId ? 'Modifiez les informations du stagiaire' : 'Remplissez le formulaire pour ajouter un nouveau stagiaire'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nom *</label>
            <input
              id="nom"
              name="nom"
              type="text"
              placeholder="Nom"
              value={form.nom}
              onChange={handleChange}
              className={`input-field ${errors.nom ? 'border-red-500 focus:ring-red-500' : ''}`}
              required
            />
            {errors.nom && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.nom}</p>}
          </div>
          <div>
            <label htmlFor="prenom" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Prénom *</label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              placeholder="Prénom"
              value={form.prenom}
              onChange={handleChange}
              className={`input-field ${errors.prenom ? 'border-red-500 focus:ring-red-500' : ''}`}
              required
            />
            {errors.prenom && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.prenom}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
            required
          />
          {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="genre" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Genre *</label>
          <select
            id="genre"
            name="genre"
            value={form.genre}
            onChange={handleChange}
            className={`input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center ${errors.genre ? 'border-red-500 focus:ring-red-500' : ''}`}
            required
          >
            <option value="">Sélectionnez un genre</option>
            <option value="Masculin">Masculin</option>
            <option value="Féminin">Féminin</option>
          </select>
          {errors.genre && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.genre}</p>}
        </div>
        <div>
          <label htmlFor="nationalite" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Nationalité *</label>
          <select id="nationalite" name="nationalite" value={form.nationalite} onChange={handleChange} className={`input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center ${errors.nationalite ? 'border-danger-500 focus:ring-danger-500' : ''}`} required>
            <option value="">Sélectionnez une nationalité</option>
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
          {errors.nationalite && <p className="form-error">{errors.nationalite}</p>}
          {form.nationalite === "Autre" && (
            <input
              type="text"
              name="customNationalite"
              value={form.customNationalite}
              onChange={handleChange}
              placeholder="Entrez votre nationalité"
              className={`input-field mt-2 ${errors.customNationalite ? 'border-danger-500 focus:ring-danger-500' : ''}`}
              required
            />
          )}
          {errors.customNationalite && <p className="form-error">{errors.customNationalite}</p>}
        </div>
        <div>
          <label htmlFor="mobile" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Mobile *</label>
          <input id="mobile" name="mobile" type="text" placeholder="Mobile (8 chiffres)" value={form.mobile} onChange={handleChange} className={`input-field ${errors.mobile ? 'border-danger-500 focus:ring-danger-500' : ''}`} required maxLength="8" pattern="[0-9]{8}" />
          {errors.mobile && <p className="form-error">{errors.mobile}</p>}
        </div>
        <div>
          <label htmlFor="numeroPiece" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Numéro pièce ID *</label>
          <input id="numeroPiece" name="numeroPiece" type="text" placeholder="Numéro pièce ID (8 chiffres)" value={form.numeroPiece} onChange={handleChange} className={`input-field ${errors.numeroPiece ? 'border-danger-500 focus:ring-danger-500' : ''}`} required maxLength="8" pattern="[0-9]{8}" />
          {errors.numeroPiece && <p className="form-error">{errors.numeroPiece}</p>}
        </div>
        <div>
          <label htmlFor="institut" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Institut *</label>
          <input id="institut" name="institut" type="text" placeholder="Institut" value={form.institut} onChange={handleChange} className={`input-field ${errors.institut ? 'border-danger-500 focus:ring-danger-500' : ''}`} required />
          {errors.institut && <p className="form-error">{errors.institut}</p>}
        </div>
        <div>
          <label htmlFor="departement" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Département *</label>
          <select id="departement" name="departement" value={form.departement} onChange={handleChange} className={`input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center ${errors.departement ? 'border-danger-500 focus:ring-danger-500' : ''}`} required>
            <option value="">Sélectionnez un département</option>
            <option value="Informatique">Informatique</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
            <option value="RH">RH</option>
            <option value="Autre">Autre</option>
          </select>
          {errors.departement && <p className="form-error">{errors.departement}</p>}
          {form.departement === "Autre" && (
            <input
              type="text"
              name="customDepartement"
              value={form.customDepartement}
              onChange={handleChange}
              placeholder="Entrez votre département"
              className={`input-field mt-2 ${errors.customDepartement ? 'border-danger-500 focus:ring-danger-500' : ''}`}
              required
            />
          )}
          {errors.customDepartement && <p className="form-error">{errors.customDepartement}</p>}
        </div>
        <div>
          <label htmlFor="statut" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Statut *</label>
          <select id="statut" name="statut" value={form.statut} onChange={handleChange} className={`input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center ${errors.statut ? 'border-danger-500 focus:ring-danger-500' : ''}`} required>
            <option value="">Sélectionnez un statut</option>
            <option value="En cours">En cours</option>
            <option value="Terminé">Terminé</option>
          </select>
          {errors.statut && <p className="form-error">{errors.statut}</p>}
        </div>
        <div>
          <label htmlFor="dateStart" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Date début *</label>
          <input id="dateStart" name="dateStart" type="date" value={form.dateStart} onChange={handleChange} className={`input-field ${errors.dateStart ? 'border-danger-500 focus:ring-danger-500' : ''}`} required />
          {errors.dateStart && <p className="form-error">{errors.dateStart}</p>}
        </div>
        <div>
          <label htmlFor="dateEnd" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Date fin *</label>
          <input id="dateEnd" name="dateEnd" type="date" value={form.dateEnd} onChange={handleChange} className={`input-field ${errors.dateEnd ? 'border-danger-500 focus:ring-danger-500' : ''}`} required />
          {errors.dateEnd && <p className="form-error">{errors.dateEnd}</p>}
        </div>
        {errors.dateRange && <p className="form-error">{errors.dateRange}</p>}
        <div>
          <label htmlFor="numberDays" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Jours (calculé)</label>
          <input id="numberDays" name="numberDays" type="number" placeholder="Jours" value={form.numberDays} onChange={handleChange} className="input-field bg-secondary-50 dark:bg-secondary-800 cursor-not-allowed" readOnly />
        </div>
        <div>
          <label htmlFor="numberMonths" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Mois (calculé)</label>
          <input id="numberMonths" name="numberMonths" type="number" placeholder="Mois" value={form.numberMonths} onChange={handleChange} className="input-field bg-secondary-50 dark:bg-secondary-800 cursor-not-allowed" readOnly />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">Mot de passe *</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            className={`input-field ${errors.password ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            required
          />
          {errors.password && <p className="form-error">{errors.password}</p>}
        </div>
        <div className="flex flex-wrap gap-4 pt-6">
          <button
            type="submit"
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!form.nom || !form.prenom || !form.email || !form.genre || !form.nationalite || !form.mobile || !form.numeroPiece || !form.institut || !form.departement || !form.dateStart || !form.dateEnd || !form.password}
          >
            {editingId ? 'Modifier' : 'Ajouter'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditingId(null);
                setForm({ nom: '', prenom: '', email: '', genre: '', departement: '', statut: '', nationalite: '', customNationalite: '', customDepartement: '', mobile: '', numeroPiece: '', institut: '', dateStart: '', dateEnd: '', numberDays: '', numberMonths: '', password: '12345' });
                setErrors({});
              }}
            >
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
