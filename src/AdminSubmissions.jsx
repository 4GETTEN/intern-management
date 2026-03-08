import { FiDownload, FiUser, FiMail, FiCalendar } from 'react-icons/fi';

export default function AdminSubmissions({ submissions }) {
  return (
    <div className="space-y-6 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">Travaux Reçus</h1>
        <p className="text-secondary-600 dark:text-secondary-400">Consultez les travaux soumis par les stagiaires.</p>
      </div>

      {submissions.length === 0 ? (
        <div className="glass-card p-8 text-center text-secondary-500">
          Aucun travail soumis récemment.
        </div>
      ) : (
        <div className="space-y-4">
          {submissions.map(submission => (
            <div key={submission.id} className="glass-card p-6">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <FiUser className="w-4 h-4 text-primary-500" />
                    <span className="font-medium text-secondary-900 dark:text-secondary-100">
                      {submission.stagiaire.prenom} {submission.stagiaire.nom}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <FiMail className="w-4 h-4 text-secondary-500" />
                    <span className="text-secondary-600 dark:text-secondary-400">{submission.stagiaire.email}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <FiCalendar className="w-4 h-4 text-secondary-500" />
                    <span className="text-sm text-secondary-500">
                      {new Date(submission.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="bg-secondary-50 dark:bg-secondary-800 p-4 rounded-lg">
                    <h3 className="font-medium text-secondary-900 dark:text-secondary-100 mb-2">Description</h3>
                    <p className="text-secondary-700 dark:text-secondary-300 whitespace-pre-wrap">{submission.description}</p>
                  </div>
                  {submission.file && (
                    <div className="mt-4 flex items-center gap-2">
                      <FiDownload className="w-4 h-4 text-primary-500" />
                      <a
                        href={submission.file.data}
                        download={submission.file.name}
                        className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
                      >
                        {submission.file.name}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
