import { useState } from 'react';

/**
 * Component for displaying statistics by nationality.
 * Allows searching and selecting a nationality to count the number of trainees from that nationality.
 */
export default function NationalitiesStat({ stagiaires }) {
  const [selectedNationality, setSelectedNationality] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Liste des nationalités
  const nationalities = [
    "Afghane", "Albanaise", "Algérienne", "Allemande", "Américaine", "Andorrane", "Angolaise", "Antiguaise et barbudienne",
    "Argentine", "Arménienne", "Australienne", "Autrichienne", "Azerbaïdjanaise", "Bahamienne", "Bahreïnienne",
    "Bangladaise", "Barbadienne", "Belge", "Bélizienne", "Béninoise", "Bhoutanaise", "Biélorusse", "Birmane",
    "Bolivienne", "Bosnienne", "Botswanaise", "Brésilienne", "Britannique", "Brunéienne", "Bulgare", "Burkinabée",
    "Burundaise", "Cambodgienne", "Camerounaise", "Canadienne", "Cap-verdienne", "Centrafricaine", "Chilienne",
    "Chinoise", "Chypriote", "Colombienne", "Comorienne", "Congolaise", "Costaricienne", "Croate", "Cubaine",
    "Danoise", "Djiboutienne", "Dominicaine", "Dominiquaise", "Égyptienne", "Émirienne", "Équatorienne", "Érythréenne",
    "Espagnole", "Est-timoraise", "Estonienne", "Éthiopienne", "Fidjienne", "Finlandaise", "Française", "Gabonaise",
    "Gambienne", "Géorgienne", "Ghanéenne", "Grenadienne", "Guatémaltèque", "Guinéenne", "Guinéenne équatoriale",
    "Guyanaise", "Haïtienne", "Hellénique", "Hondurienne", "Hongroise", "Indienne", "Indonésienne", "Irakienne",
    "Iranienne", "Irlandaise", "Islandaise", "Israélienne", "Italienne", "Ivoirienne", "Jamaïcaine", "Japonaise",
    "Jordanienne", "Kazakhe", "Kényane", "Kirghize", "Kiribatienne", "Koweïtienne", "Laotienne", "Lesothane",
    "Lettone", "Libanaise", "Libérienne", "Libyenne", "Liechtensteinoise", "Lituanienne", "Luxembourgeoise",
    "Macédonienne", "Malaisienne", "Malawienne", "Maldivienne", "Malgache", "Malienne", "Maltaise", "Marocaine",
    "Marshallaise", "Mauricienne", "Mauritanienne", "Mexicaine", "Micronésienne", "Moldave", "Monégasque",
    "Mongole", "Monténégrine", "Mozambicaine", "Namibienne", "Nauruane", "Népalaise", "Nicaraguayenne",
    "Nigérienne", "Nigériane", "Norvégienne", "Néo-zélandaise", "Omanaise", "Ougandaise", "Ouzbèke",
    "Pakistanaise", "Palaosienne", "Palestinienne", "Panaméenne", "Papouane-néo-guinéenne", "Paraguayenne",
    "Néerlandaise", "Péruvienne", "Philippine", "Polonaise", "Portugaise", "Qatarienne", "Roumaine", "Russe",
    "Rwandaise", "Saint-lucienne", "Saint-marinaise", "Saint-vincentaise et grenadine", "Salomonaise",
    "Salvadorienne", "Samoane", "Santoméenne", "Saoudienne", "Sénégalaise", "Serbe", "Seychelloise",
    "Sierra-léonaise", "Singapourienne", "Slovaque", "Slovène", "Somalienne", "Soudanaise", "Sri-lankaise",
    "Suédoise", "Suisse", "Surinamaise", "Swazie", "Syrienne", "Tadjike", "Tanzanienne", "Tchadienne",
    "Tchèque", "Thaïlandaise", "Togolaise", "Tongienne", "Trinidadienne", "Tunisienne", "Turkmène", "Turque",
    "Tuvaluane", "Ukrainienne", "Uruguayenne", "Vanuatuane", "Vaticane", "Vénézuélienne", "Vietnamienne",
    "Yéménite", "Zambienne", "Zimbabwéenne"
  ];

  // Filtre les nationalités en fonction du terme de recherche
  const filteredNationalities = nationalities.filter(nat =>
    nat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gère le changement du terme de recherche
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Gère le changement de nationalité sélectionnée
  const handleNationalityChange = (e) => {
    setSelectedNationality(e.target.value);
  };

  // Calcule le nombre de stagiaires pour la nationalité sélectionnée
  const getCount = () => {
    if (!selectedNationality) return 0;
    return stagiaires.filter(s => s.nationalite === selectedNationality).length;
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-secondary-900 dark:text-secondary-100 mb-4 slide-up">🌍 Statistiques par Nationalité</h1>
        <p className="text-lg text-muted-600 dark:text-muted-400">Explorez la répartition des stagiaires par nationalité</p>
      </div>

      {/* Search and Selection */}
      <div className="glass-card p-6 space-y-6">
        <div>
          <label htmlFor="searchInput" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Rechercher une nationalité</label>
          <input
            id="searchInput"
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            className="input-field"
            placeholder="Tapez pour filtrer les nationalités"
          />
        </div>
        <div>
          <label htmlFor="nationalitySelect" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Sélectionner une nationalité</label>
          <select
            id="nationalitySelect"
            value={selectedNationality}
            onChange={handleNationalityChange}
            className="input-field appearance-none bg-[url('data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 20 20%27%3e%3cpath stroke=%27%236b7280%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%271.5%27 d=%27m6 8 4 4 4-4%27/%3e%3c/svg%3e')] bg-no-repeat bg-right-4 bg-center"
          >
            <option value="">Choisir une nationalité</option>
            {filteredNationalities.map(nat => (
              <option key={nat} value={nat}>{nat}</option>
            ))}
          </select>
        </div>
        {selectedNationality && (
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Nombre de stagiaires {selectedNationality} :</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{getCount()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            {stagiaires.filter(s => s.nationalite === 'Tunisienne').length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Tunisienne</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
            {stagiaires.filter(s => s.nationalite === 'Française').length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Française</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
            {stagiaires.filter(s => s.nationalite !== 'Tunisienne' && s.nationalite !== 'Française').length}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Autres</div>
        </div>
      </div>
    </div>
  );
}
