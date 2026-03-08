import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiMail, FiLock, FiUser, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import PropTypes from 'prop-types';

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
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', role: 'stagiaire' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const isVisible = true;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.email.trim()) newErrors.email = 'Email requis';
    else if (!validateEmail(form.email)) newErrors.email = 'Format email invalide';

    if (!form.password.trim()) newErrors.password = 'Mot de passe requis';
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
      await new Promise(resolve => setTimeout(resolve, 1000));

      let isValid = false;
      let user = null;

      if (form.role === 'admin') {
        if (form.email === 'admin@myapp.com') {
          const storedAdminPassword = localStorage.getItem('adminPassword') || hashPassword('admin123');
          if (hashPassword(form.password) === storedAdminPassword) {
            isValid = true;
            user = { role: 'admin', username: 'admin' };
          }
        }
      } else if (form.role === 'stagiaire') {
        if (form.email === 'admin@myapp.com') {
          const storedAdminPassword = localStorage.getItem('adminPassword') || hashPassword('admin123');
          if (hashPassword(form.password) === storedAdminPassword) {
            isValid = true;
            user = { role: 'stagiaire', stagiaire: { id: 0, nom: 'Admin', prenom: 'Admin', email: 'admin@myapp.com' }, username: 'admin@myapp.com' };
          }
        } else {
          const stagiaire = stagiaires.find(s => s.email === form.email);
          if (stagiaire) {
            const storedPassword = localStorage.getItem(`stagiaire_${stagiaire.id}_password`);
            if (storedPassword && hashPassword(form.password) === storedPassword) {
              isValid = true;
              user = { role: 'stagiaire', stagiaire, username: stagiaire.email };
            } else if (!storedPassword) {
              localStorage.setItem(`stagiaire_${stagiaire.id}_password`, hashPassword(form.password));
              isValid = true;
              user = { role: 'stagiaire', stagiaire, username: stagiaire.email };
            }
          }
        }
      }

      setIsLoading(false);
      if (isValid) {
        onLogin(user);
        navigate(user.role === 'admin' ? '/admin' : '/stagiaire');
      } else {
        setErrors({ general: 'Email/mot de passe incorrect ou utilisateur non trouvé' });
        toast.error('Email/mot de passe incorrect ou utilisateur non trouvé');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-primary-100 dark:from-secondary-950 dark:via-primary-950 dark:to-secondary-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className={`w-full max-w-md transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 dark:bg-primary-500 rounded-2xl mb-4 shadow-glow-primary">
            <FiShield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">Bienvenue</h1>
          <p className="text-muted-600 dark:text-muted-400">Connectez-vous à votre compte</p>
        </div>

        {/* Login Card */}
        <div className="glass-card p-8 shadow-large">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-3">Type de compte</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, role: 'stagiaire' }))}
                  className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all duration-200 ${
                    form.role === 'stagiaire'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 shadow-soft'
                      : 'border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:border-primary-300 dark:hover:border-primary-600'
                  }`}
                >
                  <FiUser className="inline mr-2" />
                  Stagiaire
                </button>
                <button
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, role: 'admin' }))}
                  className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all duration-200 ${
                    form.role === 'admin'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 shadow-soft'
                      : 'border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-600 dark:text-secondary-400 hover:border-primary-300 dark:hover:border-primary-600'
                  }`}
                >
                  <FiShield className="inline mr-2" />
                  Admin
                </button>
              </div>
            </div>

            {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="exemple@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`input-field pl-12 ${errors.email ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                  />
                  <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-400" />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-danger-600 dark:text-danger-400">{errors.email}</p>
                )}
              </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className={`input-field pl-12 pr-12 ${errors.password ? 'border-danger-500 focus:ring-danger-500' : ''}`}
                />
                <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-400" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-400 hover:text-secondary-600 dark:hover:text-secondary-300 transition-colors"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-danger-600 dark:text-danger-400">{errors.password}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all duration-200 hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Connexion...
                </>
              ) : (
                <>
                  <FiShield className="w-5 h-5" />
                  Se connecter
                </>
              )}
            </button>

            {/* General Error */}
            {errors.general && (
              <div className="p-3 bg-danger-50 dark:bg-danger-950 border border-danger-200 dark:border-danger-800 rounded-lg">
                <p className="text-sm text-danger-600 dark:text-danger-400 text-center">{errors.general}</p>
              </div>
            )}

            {/* Footer Links */}
            <div className="text-center space-y-2 pt-4 border-t border-secondary-200 dark:border-secondary-700">
              <a href="#" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                Mot de passe oublié ?
              </a>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-500 dark:text-muted-400">
            Système de gestion des stagiaires © 2024
          </p>
        </div>
      </div>
    </div>
  );
}

Login.propTypes = {
  onLogin: PropTypes.func.isRequired,
  stagiaires: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      nom: PropTypes.string.isRequired,
      email: PropTypes.string,
      prenom: PropTypes.string.isRequired,
    })
  ).isRequired,
};
