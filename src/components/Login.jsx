import { useState, useEffect } from 'react';

// Simple hash function for client-side password hashing
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
};

export default function Login({ onLogin, stagiaires }) {
  const [form, setForm] = useState({ email: '', password: '', role: 'stagiaire', stagiaireId: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [changeForm, setChangeForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [changeErrors, setChangeErrors] = useState({});

  useEffect(() => {
    // Trigger animation on mount
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleChangePasswordChange = (e) => {
    const { name, value } = e.target;
    setChangeForm(prev => ({ ...prev, [name]: value }));
    if (changeErrors[name]) setChangeErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};
    if (form.role === 'admin') {
      if (!form.email.trim()) newErrors.email = 'Email requis';
      else if (!validateEmail(form.email)) newErrors.email = 'Format email invalide';
    }
    if (!form.password.trim()) newErrors.password = 'Mot de passe requis';
    else if (form.password.length < 6) newErrors.password = 'Mot de passe doit contenir au moins 6 caractères';
    if (form.role === 'stagiaire' && !form.stagiaireId) newErrors.stagiaireId = 'Sélectionnez un stagiaire';
    return newErrors;
  };

  const hashPassword = (password) => {
    return simpleHash(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 1000));

      let isValid = false;
      let user = null;

      if (form.role === 'admin') {
        if (form.email === 'admin@myapp.com') {
          const storedAdminPassword = localStorage.getItem('adminPassword') || hashPassword('1234');
          if (hashPassword(form.password) === storedAdminPassword) {
            isValid = true;
            user = { role: 'admin' };
          }
        }
      } else if (form.role === 'stagiaire') {
        const stagiaire = stagiaires.find(s => s.id == form.stagiaireId);
        if (stagiaire) {
          const storedPassword = localStorage.getItem(`stagiaire_${stagiaire.id}_password`);
          if (storedPassword && hashPassword(form.password) === storedPassword) {
            isValid = true;
            user = { role: 'stagiaire', stagiaire };
          } else if (!storedPassword) {
            // First login, set password
            localStorage.setItem(`stagiaire_${stagiaire.id}_password`, hashPassword(form.password));
            isValid = true;
            user = { role: 'stagiaire', stagiaire };
          }
        }
      }

      setIsLoading(false);
      if (isValid) {
        onLogin(user);
      } else {
        setErrors({ general: 'Email/mot de passe incorrect ou utilisateur non trouvé' });
      }
    }
  };

  const handleChangePasswordSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!changeForm.oldPassword.trim()) newErrors.oldPassword = 'Ancien mot de passe requis';
    if (!changeForm.newPassword.trim()) newErrors.newPassword = 'Nouveau mot de passe requis';
    else if (changeForm.newPassword.length < 6) newErrors.newPassword = 'Nouveau mot de passe doit contenir au moins 6 caractères';
    if (changeForm.newPassword !== changeForm.confirmPassword) newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';

    setChangeErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // For simplicity, assume admin for change password
      const storedAdminPassword = localStorage.getItem('adminPassword') || hashPassword('1234');
      if (hashPassword(changeForm.oldPassword) === storedAdminPassword) {
        localStorage.setItem('adminPassword', hashPassword(changeForm.newPassword));
        alert('Mot de passe changé avec succès');
        setShowChangePassword(false);
        setChangeForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setChangeErrors({ oldPassword: 'Ancien mot de passe incorrect' });
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-gradient-to-r from-indigo-400 to-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      </div>

      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div
          className={`w-full max-w-md bg-white/10 dark:bg-gray-800/10 backdrop-blur-md border border-white/20 dark:border-gray-700/20 rounded-2xl shadow-2xl p-8 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {/* App Name/Logo */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">MyApp</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rôle
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-colors duration-200 text-gray-900 dark:text-white"
              >
                <option value="admin" className="bg-white dark:bg-gray-800">Admin</option>
                <option value="stagiaire" className="bg-white dark:bg-gray-800">Stagiaire</option>
              </select>
            </div>

            {/* Email Field for Admin */}
            {form.role === 'admin' && (
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@myapp.com"
                  className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-0 outline-none transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                    {errors.email}
                  </p>
                )}
              </div>
            )}

            {/* Stagiaire Selection */}
            {form.role === 'stagiaire' && (
              <div>
                <label htmlFor="stagiaireId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Stagiaire
                </label>
                <select
                  id="stagiaireId"
                  name="stagiaireId"
                  value={form.stagiaireId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 outline-none transition-colors duration-200 text-gray-900 dark:text-white"
                  aria-describedby={errors.stagiaireId ? 'stagiaire-error' : undefined}
                >
                  <option value="" className="bg-white dark:bg-gray-800">Sélectionnez un stagiaire</option>
                  {stagiaires.map(s => (
                    <option key={s.id} value={s.id} className="bg-white dark:bg-gray-800">{s.nom} {s.prenom}</option>
                  ))}
                </select>
                {errors.stagiaireId && (
                  <p id="stagiaire-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                    {errors.stagiaireId}
                  </p>
                )}
              </div>
            )}

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Votre mot de passe"
                  className="w-full px-3 py-2 pr-10 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-0 outline-none transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : null}
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>

            {/* General Error */}
            {errors.general && <p className="mt-4 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">{errors.general}</p>}

            {/* Links */}
            <div className="mt-6 text-center space-y-2">
              <a href="#" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors">Mot de passe oublié ?</a>
              <br />
              <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors">S'inscrire</a>
            </div>
          </form>

          {/* Change Password Button */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 transition-colors"
            >
              Changer mot de passe (Admin)
            </button>
          </div>

          {/* Change Password Form */}
          {showChangePassword && (
            <form onSubmit={handleChangePasswordSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="oldPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ancien mot de passe
                </label>
                <input
                  type="password"
                  id="oldPassword"
                  name="oldPassword"
                  value={changeForm.oldPassword}
                  onChange={handleChangePasswordChange}
                  className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-0 outline-none transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  aria-describedby={changeErrors.oldPassword ? 'oldPassword-error' : undefined}
                />
                {changeErrors.oldPassword && (
                  <p id="oldPassword-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                    {changeErrors.oldPassword}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nouveau mot de passe
                </label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  value={changeForm.newPassword}
                  onChange={handleChangePasswordChange}
                  className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-0 outline-none transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  aria-describedby={changeErrors.newPassword ? 'newPassword-error' : undefined}
                />
                {changeErrors.newPassword && (
                  <p id="newPassword-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                    {changeErrors.newPassword}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Confirmer nouveau mot de passe
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={changeForm.confirmPassword}
                  onChange={handleChangePasswordChange}
                  className="w-full px-3 py-2 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-0 outline-none transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  aria-describedby={changeErrors.confirmPassword ? 'confirmPassword-error' : undefined}
                />
                {changeErrors.confirmPassword && (
                  <p id="confirmPassword-error" className="mt-1 text-sm text-red-600 dark:text-red-400 transition-opacity duration-200">
                    {changeErrors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
              >
                Changer
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
