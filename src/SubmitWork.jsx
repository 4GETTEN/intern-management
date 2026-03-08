import { useState } from 'react';
import { FiUpload, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function SubmitWork({ user, submissionHooks }) {
  const [file, setFile] = useState(null);
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.error('Veuillez saisir une description.');
      return;
    }
    submissionHooks.submitWork(user.stagiaire, description.trim(), file);
    toast.success('Travail soumis avec succès !');
    setFile(null);
    setDescription('');
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">Soumettre un travail</h1>
        <p className="text-secondary-600 dark:text-secondary-400">Envoyez vos rapports et tâches terminées.</p>
      </div>

      <div className="glass-card p-8 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Description
            </label>
            <textarea
              className="input-field min-h-[120px]"
              placeholder="Décrivez le travail effectué..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
              Fichier joint
            </label>
            <div className="border-2 border-dashed border-secondary-300 dark:border-secondary-700 rounded-xl p-8 text-center hover:border-primary-500 transition-colors cursor-pointer relative">
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <div className="flex flex-col items-center gap-2">
                {file ? (
                  <>
                    <FiCheck className="w-10 h-10 text-success-500" />
                    <span className="text-secondary-900 dark:text-secondary-100 font-medium">{file.name}</span>
                  </>
                ) : (
                  <>
                    <FiUpload className="w-10 h-10 text-secondary-400" />
                    <span className="text-secondary-500">Cliquez ou glissez un fichier ici</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2">
            <FiUpload /> Soumettre
          </button>
        </form>
      </div>
    </div>
  );
}