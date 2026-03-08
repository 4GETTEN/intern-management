import { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function AdminMessages({ messageHooks, user, stagiaires }) {
  const [selectedStagiaire, setSelectedStagiaire] = useState('');
  const [messageContent, setMessageContent] = useState('');

  const userMessages = messageHooks.getMessagesForUser(user);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!selectedStagiaire || !messageContent.trim()) {
      toast.error('Veuillez sélectionner un stagiaire et saisir un message.');
      return;
    }
    messageHooks.sendMessage(user.username, selectedStagiaire, messageContent.trim());
    setMessageContent('');
    toast.success('Message envoyé!');
  };

  return (
    <div className="space-y-6 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">Messagerie Admin</h1>
        <p className="text-secondary-600 dark:text-secondary-400">Envoyer et recevoir des messages avec les stagiaires.</p>
      </div>

      {/* Send Message Form */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold mb-4">Envoyer un message</h2>
        <form onSubmit={handleSendMessage} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Sélectionner un stagiaire</label>
            <select
              value={selectedStagiaire}
              onChange={(e) => setSelectedStagiaire(e.target.value)}
              className="w-full p-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100"
            >
              <option value="">Choisir un stagiaire</option>
              {stagiaires.map(s => (
                <option key={s.id} value={s.email}>{s.nom} {s.prenom}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              rows={4}
              className="w-full p-3 border border-secondary-300 dark:border-secondary-600 rounded-lg bg-white dark:bg-secondary-800 text-secondary-900 dark:text-secondary-100"
              placeholder="Tapez votre message ici..."
            />
          </div>
          <button type="submit" className="btn-primary">Envoyer</button>
        </form>
      </div>

      {/* Messages List */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold mb-4">Messages reçus et envoyés</h2>
        {userMessages.length === 0 ? (
          <p className="text-center text-secondary-500">Aucun message pour le moment.</p>
        ) : (
          <div className="space-y-4">
            {userMessages.map(msg => (
              <div key={msg.id} className={`p-4 rounded-lg ${msg.from === user.username ? 'bg-primary-100 dark:bg-primary-900/30 ml-8' : 'bg-secondary-100 dark:bg-secondary-800 mr-8'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium">{msg.from === user.username ? 'Vous' : msg.from}</span>
                  <span className="text-sm text-secondary-500">{new Date(msg.timestamp).toLocaleString()}</span>
                </div>
                <p>{msg.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
