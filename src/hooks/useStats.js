import { useState } from 'react';

/**
 * Custom hook for managing statistics calculations and comparisons for trainees.
 * Provides functions to compute stats by year and handle multi-year comparisons with CSV export.
 * @param {Array} stagiaires - The list of trainees to analyze.
 * @returns {Object} Hook state and functions for statistics management.
 */
export function useStats(stagiaires) {
  const [statForm, setStatForm] = useState({ yearA: '', yearB: '' });
  const [statErrors, setStatErrors] = useState({});
  const [statResult, setStatResult] = useState(null);
  const [selectedYears, setSelectedYears] = useState([]);
  const [multiResult, setMultiResult] = useState(null);

  function computeStagiaireStatsForYear(year) {
    const yearNum = Number(year);
    const filtered = stagiaires.filter(s => {
      try {
        const startYear = new Date(s.dateStart).getFullYear();
        return startYear === yearNum;
      } catch {
        return false;
      }
    });
    return {
      total: filtered.length,
      enCours: filtered.filter(s => s.statut === 'En cours').length,
      termine: filtered.filter(s => s.statut === 'Terminé').length,
      masculin: filtered.filter(s => s.genre === 'Masculin').length,
      feminin: filtered.filter(s => s.genre === 'Féminin').length,
      tunisienne: filtered.filter(s => s.nationalite === 'Tunisienne').length,
      autresNationalites: filtered.filter(s => s.nationalite !== 'Tunisienne').length,
    };
  }

  function handleStatCompare(e) {
    e.preventDefault();

    const newErrors = {};
    if (!statForm.yearA || !/^[0-9]{4}$/.test(statForm.yearA)) {
      newErrors.yearA = "Année A valide requise";
    }
    if (!statForm.yearB || !/^[0-9]{4}$/.test(statForm.yearB)) {
      newErrors.yearB = "Année B valide requise";
    }

    setStatErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const statsA = computeStagiaireStatsForYear(statForm.yearA);
      const statsB = computeStagiaireStatsForYear(statForm.yearB);

      setStatResult({
        yearA: statForm.yearA,
        yearB: statForm.yearB,
        statsA,
        statsB,
        diff: {
          total: statsB.total - statsA.total,
          enCours: statsB.enCours - statsA.enCours,
          termine: statsB.termine - statsA.termine,
        }
      });
    }
  }

  function handleStatChange(e) {
    const { name, value } = e.target;
    setStatForm({ ...statForm, [name]: value });
    setStatErrors({ ...statErrors, [name]: '' });
  }

  function handleStatCompareMultiple(e) {
    e.preventDefault();

    if (selectedYears.length < 2) {
      alert("Sélectionnez au moins 2 années");
      return;
    }

    const results = selectedYears.map(year => ({
      year,
      stats: computeStagiaireStatsForYear(year),
    }));

    setMultiResult(results);
  }

  function clearMultiSelection() {
    setSelectedYears([]);
    setMultiResult(null);
  }

  function toggleYearSelection(year) {
    setSelectedYears(prev =>
      prev.includes(year)
        ? prev.filter(y => y !== year)
        : [...prev, year]
    );
  }

  function exportMultiCSV() {
    if (!multiResult) return;

    const csv = [
      ['Année', 'Total', 'En cours', 'Terminé'],
      ...multiResult.map(r => [r.year, r.stats.total, r.stats.enCours, r.stats.termine])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'stats-multiples.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return {
    statForm,
    statErrors,
    statResult,
    selectedYears,
    multiResult,
    handleStatCompare,
    handleStatChange,
    handleStatCompareMultiple,
    clearMultiSelection,
    toggleYearSelection,
    exportMultiCSV,
    computeStagiaireStatsForYear,
  };
}
