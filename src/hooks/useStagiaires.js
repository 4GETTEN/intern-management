import { useState, useEffect } from 'react';

/**
 * Custom hook for managing trainee (stagiaire) data and form state.
 * Handles CRUD operations, form validation, and local storage persistence.
 * @returns {Object} Hook state and functions for managing trainees.
 */
export function useStagiaires() {
  const [stagiaires, setStagiaires] = useState(() => {
    try {
      const sauvegarde = localStorage.getItem('stagiaires');
      return sauvegarde ? JSON.parse(sauvegarde) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    genre: "",
    departement: "",
    statut: "En cours",
    nationalite: "",
    customNationalite: "",
    customDepartement: "",
    mobile: "",
    numeroPiece: "",
    institut: "",
    dateStart: "",
    dateEnd: "",
    numberDays: "",
    numberMonths: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  // Persist trainees data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('stagiaires', JSON.stringify(stagiaires));
  }, [stagiaires]);

  /**
   * Handles form input changes and performs automatic calculations for dates.
   * Calculates duration in days and months when start/end dates are provided.
   * @param {Event} e - The change event from the input field.
   */
  function handleChange(e) {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };

    if (name === "dateStart" || name === "dateEnd") {
      const startDate = nextForm.dateStart;
      const endDate = nextForm.dateEnd;

      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
          setErrors(prev => ({ ...prev, dateRange: "Dates invalides." }));
          nextForm.numberDays = "";
          nextForm.numberMonths = "";
        } else if (start > end) {
          setErrors(prev => ({ ...prev, dateRange: "La date de début doit être antérieure à la date de fin." }));
          nextForm.numberDays = "";
          nextForm.numberMonths = "";
        } else {
          const nextErrors = { ...errors };
          delete nextErrors.dateRange;
          setErrors(nextErrors);

          const timeDiff = end - start;
          const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)) + 1;

          nextForm.numberDays = daysDiff.toString();
          nextForm.numberMonths = (daysDiff / 30).toFixed(1);
        }
      }
    }

    setForm(nextForm);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (!form.nom.trim()) newErrors.nom = "Nom requis";
    if (!form.prenom.trim()) newErrors.prenom = "Prénom requis";
    if (!form.genre.trim()) newErrors.genre = "Genre requis";
    if (!form.nationalite.trim()) newErrors.nationalite = "Nationalité requise";
    if (form.nationalite === "Autre" && !form.customNationalite.trim()) newErrors.customNationalite = "Nationalité personnalisée requise";
    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile requis";
    } else if (!/^[0-9]{8}$/.test(form.mobile.trim())) {
      newErrors.mobile = "Mobile doit contenir 8 chiffres";
    }
    if (!form.numeroPiece.trim()) {
      newErrors.numeroPiece = "Numéro pièce ID requis";
    } else if (!/^[0-9]{8}$/.test(form.numeroPiece.trim())) {
      newErrors.numeroPiece = "Numéro pièce ID doit contenir 8 chiffres";
    }
    if (!form.institut.trim()) newErrors.institut = "Institut requis";
    if (!form.departement) newErrors.departement = "Département requis";
    if (form.departement === "Autre" && !form.customDepartement.trim()) newErrors.customDepartement = "Département personnalisé requis";
    if (!form.dateStart) newErrors.dateStart = "Date début requise";
    if (!form.dateEnd) newErrors.dateEnd = "Date fin requise";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const finalForm = { ...form };
      if (form.nationalite === "Autre") {
        finalForm.nationalite = form.customNationalite;
      }
      if (form.departement === "Autre") {
        finalForm.departement = form.customDepartement;
      }
      if (editingId) {
        setStagiaires(stagiaires.map(s => s.id === editingId ? { ...finalForm, id: editingId } : s));
        setEditingId(null);
      } else {
        const newStagiaire = { ...finalForm, id: Date.now() };
        setStagiaires([...stagiaires, newStagiaire]);
      }

      setForm({
        nom: "",
        prenom: "",
        genre: "",
        departement: "",
        statut: "En cours",
        nationalite: "",
        mobile: "",
        numeroPiece: "",
        institut: "",
        dateStart: "",
        dateEnd: "",
        numberDays: "",
        numberMonths: "",
        password: "12345",
      });
      setErrors({});
    }
  }

  /**
   * Deletes a trainee from the list by ID.
   * @param {number} id - The ID of the trainee to delete.
   */
  function handleDelete(id) {
    setStagiaires(stagiaires.filter(s => s.id !== id));
  }

  /**
   * Loads a trainee's data into the form for editing.
   * @param {number} id - The ID of the trainee to edit.
   */
  function handleEdit(id) {
    const stagiaire = stagiaires.find(s => s.id === id);
    if (stagiaire) {
      setForm(stagiaire);
      setEditingId(id);
    }
  }

  return {
    stagiaires,
    setStagiaires,
    form,
    setForm,
    errors,
    setErrors,
    editingId,
    setEditingId,
    handleChange,
    handleSubmit,
    handleDelete,
    handleEdit,
  };
}
