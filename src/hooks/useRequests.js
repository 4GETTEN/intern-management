import { useState, useEffect } from 'react';

/**
 * Custom hook for managing budget requests and their form state.
 * Calculates current trainee count for the requested year and persists requests to localStorage.
 * @param {Array} stagiaires - The list of trainees to calculate counts from.
 * @returns {Object} Hook state and functions for managing requests.
 */
export function useRequests(stagiaires) {
  const [requests, setRequests] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('requests');
      return sauvegarde ? JSON.parse(sauvegarde) : [];
    } catch {
      return [];
    }
  });

  const [requestForm, setRequestForm] = useState({
    budget: "",
    duree: "",
    nombre: "",
    annee: "",
  });

  const [requestErrors, setRequestErrors] = useState({});

  useEffect(() => {
    localStorage.setItem('requests', JSON.stringify(requests));
  }, [requests]);

  function handleRequestSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (!requestForm.budget || isNaN(Number(requestForm.budget)) || Number(requestForm.budget) <= 0) {
      newErrors.budget = "Budget valide requis";
    }
    if (!requestForm.duree || isNaN(Number(requestForm.duree)) || Number(requestForm.duree) <= 0) {
      newErrors.duree = "Durée valide requise";
    }
    if (!requestForm.nombre || isNaN(Number(requestForm.nombre)) || Number(requestForm.nombre) <= 0) {
      newErrors.nombre = "Nombre valide requis";
    }
    if (!requestForm.annee || !/^[0-9]{4}$/.test(requestForm.annee)) {
      newErrors.annee = "Année valide requise";
    }

    setRequestErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const newRequest = {
        reqBudget: Number(requestForm.budget),
        reqDuree: Number(requestForm.duree),
        reqNombre: Number(requestForm.nombre),
        reqAnnee: requestForm.annee,
        reqCount: stagiaires.filter(s => {
          try {
            return new Date(s.dateStart).getFullYear() === Number(requestForm.annee);
          } catch {
            return false;
          }
        }).length,
        stagCount: stagiaires.length,
      };
      setRequests([...requests, newRequest]);

      setRequestForm({
        budget: "",
        duree: "",
        nombre: "",
        annee: "",
      });
      setRequestErrors({});
    }
  }

  function handleRequestChange(e) {
    const { name, value } = e.target;
    setRequestForm({ ...requestForm, [name]: value.trim() });
    setRequestErrors({ ...requestErrors, [name]: '' });
  }

  return {
    requests,
    setRequests,
    requestForm,
    setRequestForm,
    requestErrors,
    setRequestErrors,
    handleRequestSubmit,
    handleRequestChange,
  };
}
