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
    <div>
      <div className="block-indicator" aria-hidden="true">Nationalities Stat</div>
      <h2>📊 Statistiques par Nationalité</h2>
      <div className="form">
        <div>
          <label htmlFor="searchInput">Rechercher une nationalité</label>
          <input
            id="searchInput"
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            className="input"
            placeholder="Tapez pour filtrer les nationalités"
          />
        </div>
        <div>
          <label htmlFor="nationalitySelect">Sélectionner une nationalité</label>
          <select id="nationalitySelect" value={selectedNationality} onChange={handleNationalityChange} className="select">
            <option value="">Choisir une nationalité</option>
            {filteredNationalities.map(nat => (
              <option key={nat} value={nat}>{nat}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="countResult">Nombre de stagiaires</label>
          <input id="countResult" type="number" value={getCount()} className="input" readOnly />
        </div>
      </div>
    </div>
  );
}
