/**
 * Exports the list of trainees to a CSV file for download.
 * Creates a downloadable CSV with headers and trainee data.
 * @param {Array} stagiaires - The list of trainees to export.
 */
export function downloadCSV(stagiaires) {
  const csv = [
    ['Nom', 'Prénom', 'Nationalité', 'Mobile', 'Pièce ID', 'Institut', 'Date début', 'Date fin', 'Jours', 'Mois', 'Département', 'Statut'],
    ...stagiaires.map(s => [
      s.nom, s.prenom, s.nationalite, s.mobile, s.numeroPiece, s.institut,
      s.dateStart || '', s.dateEnd || '', s.numberDays || '', s.numberMonths || '', s.departement, s.statut
    ])
  ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'stagiaires.csv';
  a.click();
  URL.revokeObjectURL(url);
}
