import { useState, useEffect } from 'react';

/**
 * Custom hook for managing work submissions.
 * Persists submissions to localStorage.
 * @returns {Object} Hook state and functions for managing submissions.
 */
export function useSubmissions() {
  const [submissions, setSubmissions] = useState(() => {
    try {
      const saved = localStorage.getItem('submissions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('submissions', JSON.stringify(submissions));
  }, [submissions]);

  const submitWork = async (stagiaire, description, file) => {
    let fileData = null;
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      await new Promise(resolve => reader.onload = resolve);
      fileData = {
        name: file.name,
        type: file.type,
        data: reader.result,
      };
    }
    const newSubmission = {
      id: Date.now(),
      stagiaire: {
        id: stagiaire.id,
        nom: stagiaire.nom,
        prenom: stagiaire.prenom,
        email: stagiaire.email,
      },
      description,
      file: fileData,
      timestamp: new Date().toISOString(),
    };
    setSubmissions(prev => [...prev, newSubmission]);
  };

  return {
    submissions,
    submitWork,
  };
}
