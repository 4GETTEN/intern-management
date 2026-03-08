import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

// API Base URL - Change this if your backend runs on a different port
const API_BASE_URL = 'http://localhost:5000/api/stagiaires';

/**
 * Custom hook for managing trainee (stagiaire) data and form state.
 * Handles CRUD operations with the backend API instead of localStorage.
 * @returns {Object} Hook state and functions for managing trainees.
 */
export function useStagiaires() {
  const [stagiaires, setStagiaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    genre: "",
    departement: "",
    statut: "",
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

  /**
   * Fetch all stagiaires from the backend API on component mount
   */
  useEffect(() => {
    fetchStagiaires();
  }, []);

  /**
   * Fetch all interns from the backend
   */
  const fetchStagiaires = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_BASE_URL);
      
      if (!response.ok) {
        throw new Error('Failed to fetch stagiaires');
      }
      
      const data = await response.json();
      setStagiaires(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching stagiaires:', err);
      setError(err.message);
      toast.error('Erreur lors du chargement des stagiaires');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handles form input changes and performs automatic calculations for dates.
   * Calculates duration in days and months when start/end dates are provided.
   * @param {Event} e - The change event from the input field.
   */
  const handleChange = useCallback((e) => {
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
  }, [form, errors]);

  /**
   * Handle form submission - creates or updates a Stagiaire
   * @param {Event} e - The submit event from the form
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.nom.trim()) newErrors.nom = "Nom requis";
    if (!form.prenom.trim()) newErrors.prenom = "Prénom requis";
    if (!form.email.trim()) newErrors.email = "Email requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Email invalide";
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
    if (!form.statut) newErrors.statut = "Statut requis";
    if (!form.dateStart) newErrors.dateStart = "Date début requise";
    if (!form.dateEnd) newErrors.dateEnd = "Date fin requise";
    if (!form.password) newErrors.password = "Mot de passe requis";

    if (form.dateStart && form.dateEnd) {
      const start = new Date(form.dateStart);
      const end = new Date(form.dateEnd);
      if (start > end) {
        newErrors.dateRange = "La date de début doit être antérieure à la date de fin.";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const finalForm = { ...form };
      if (form.nationalite === "Autre") {
        finalForm.nationalite = form.customNationalite;
      }
      if (form.departement === "Autre") {
        finalForm.departement = form.customDepartement;
      }

      try {
        if (editingId) {
          // Update existing Stagiaire
          const response = await fetch(`${API_BASE_URL}/${editingId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(finalForm),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update');
          }

          // Update local state with the response
          const updatedStagiaire = await response.json();
          setStagiaires(stagiaires.map(s => s._id === editingId ? updatedStagiaire : s));
          setEditingId(null);
          toast.success("Stagiaire modifié avec succès");
        } else {
          // Create new Stagiaire
          const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(finalForm),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to create');
          }

          // Add new Stagiaire to local state
          const newStagiaire = await response.json();
          setStagiaires([newStagiaire, ...stagiaires]);
          toast.success("Stagiaire ajouté avec succès");
        }

        // Reset form
        setForm({
          nom: "",
          prenom: "",
          email: "",
          genre: "",
          departement: "",
          statut: "",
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
          password: "12345",
        });
        setErrors({});
      } catch (err) {
        console.error('Error saving stagiaire:', err);
        toast.error(err.message || "Erreur lors de l'enregistrement");
      }
    } else {
      toast.error("Veuillez corriger les erreurs dans le formulaire.");
    }
  };

  /**
   * Deletes a trainee from the list by ID.
   * @param {string} id - The ID of the trainee to delete.
   */
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete');
      }

      setStagiaires(stagiaires.filter(s => s._id !== id));
      toast.success("Stagiaire supprimé avec succès");
    } catch (err) {
      console.error('Error deleting stagiaire:', err);
      toast.error("Erreur lors de la suppression");
    }
  };

  /**
   * Loads a trainee's data into the form for editing.
   * @param {string} id - The ID of the trainee to edit.
   */
  const handleEdit = (id) => {
    const stagiaire = stagiaires.find(s => s._id === id);
    if (stagiaire) {
      setForm(stagiaire);
      setEditingId(id);
    }
  };

  return {
    stagiaires,
    setStagiaires,
    loading,
    error,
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
    refreshStagiaires: fetchStagiaires,
  };
}
