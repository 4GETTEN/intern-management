import { useState, useMemo, useCallback } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { FiSun, FiMoon, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { AnimatePresence, motion } from 'framer-motion';

// --- Layouts & Auth ---
import ProtectedRoute from './hooks/ProtectedRoute';
import Login from './components/Login';

// --- Hooks & Context ---
import { useStagiaires } from './hooks/useStagiaires';
import { useRequests } from './hooks/useRequests';
import { useStats } from './hooks/useStats';
import { useMessages } from './hooks/useMessages';
import { useSubmissions } from './hooks/useSubmissions';
import { ThemeProvider } from './contexts/ThemeContext';
import { useTheme } from './hooks/useTheme';
import { downloadCSV } from './utils';

// --- Navigation ---
import AdminNav from './components/AdminNav';
import StagiaireNav from './components/StagiaireNav';

// --- Pages ---
import Dashboard from './components/Dashboard';
import AddForm from './components/AddForm';
import Stat from './components/Stat';
import Request from './components/Request';
import List from './components/List';
import NationalitiesStat from './components/NationalitiesStat';
import SubmitWork from './SubmitWork';
import StagiaireMessages from './StagiaireMessages';
import AdminSubmissions from './AdminSubmissions';
import AdminMessages from './AdminMessages';


// --- Main App Layout ---
const AppLayout = ({ user, onLogout }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-secondary-50 dark:bg-secondary-950 transition-colors duration-300 overflow-hidden">
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-secondary-900 border-r border-secondary-200 dark:border-secondary-800 transform transition-transform duration-300 ease-in-out flex flex-col ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-secondary-100 dark:border-secondary-800 flex items-center justify-between">
          <span className="font-bold text-lg tracking-tight text-secondary-900 dark:text-white">GestionStagiaires</span>
          <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-secondary-500"><FiX size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4">
          {user.role === 'admin' ? <AdminNav /> : <StagiaireNav />}
        </div>
        <div className="p-4 border-t border-secondary-100 dark:border-secondary-800 bg-secondary-50/50 dark:bg-secondary-950/30">
            <div className="flex items-center gap-3 mb-4 px-2">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 flex items-center justify-center font-bold">
                    {user?.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-secondary-900 dark:text-white truncate">{user?.username}</p>
                    <p className="text-xs text-secondary-500 truncate capitalize">{user?.role}</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                <button onClick={toggleDarkMode} className="btn-secondary text-xs py-2 flex items-center justify-center gap-2">
                    {darkMode ? <FiSun /> : <FiMoon />} {darkMode ? 'Light' : 'Dark'}
                </button>
                <button onClick={onLogout} className="btn-destructive text-xs py-2 flex items-center justify-center gap-2">
                    <FiLogOut /> Sortir
                </button>
            </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="lg:hidden bg-white dark:bg-secondary-900 border-b border-secondary-200 dark:border-secondary-800 p-4 flex items-center justify-between z-30">
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-secondary-600 dark:text-secondary-300"><FiMenu size={24} /></button>
        </header>
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="h-full">
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('currentUser')); } catch { return null; }
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [searchField, setSearchField] = useState('nom');
  const [dashboardYear, setDashboardYear] = useState('');
  const [dashboardYearError, setDashboardYearError] = useState('');
  const [dashboardStats, setDashboardStats] = useState(null);

  const stagiaireHooks = useStagiaires();
  const requestHooks = useRequests(stagiaireHooks.stagiaires);
  const statHooks = useStats(stagiaireHooks.stagiaires);
  const messageHooks = useMessages();
  const submissionHooks = useSubmissions();

  const handleLogin = useCallback((userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    toast.success('Connexion réussie!');
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('currentUser');
    toast.success('Déconnexion réussie.');
  }, []);

  const filteredStagiaires = useMemo(() => {
    return stagiaireHooks.stagiaires.filter(s => {
      if (!searchTerm) return true;
      const fieldValue = s[searchField]?.toString().toLowerCase() || '';
      return fieldValue.includes(searchTerm.toLowerCase());
    });
  }, [stagiaireHooks.stagiaires, searchTerm, searchField]);

  const uniqueYears = useMemo(() => {
    return [...new Set(stagiaireHooks.stagiaires.map(s => {
      try { return new Date(s.dateStart).getFullYear(); } catch { return null; }
    }).filter(Boolean))].sort((a, b) => b - a);
  }, [stagiaireHooks.stagiaires]);

  return (
    <ThemeProvider>
      <Toaster position="top-center" toastOptions={{ className: 'dark:bg-secondary-800 dark:text-white' }} />
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} stagiaires={stagiaireHooks.stagiaires} />} />
        
        {/* Admin Routes */}
        <Route element={<ProtectedRoute user={user} allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AppLayout user={user} onLogout={handleLogout} />}>
            <Route path="dashboard" element={<Dashboard stagiaires={stagiaireHooks.stagiaires} dashboardYear={dashboardYear} setDashboardYear={setDashboardYear} dashboardYearError={dashboardYearError} setDashboardYearError={setDashboardYearError} dashboardStats={dashboardStats} setDashboardStats={setDashboardStats} uniqueYears={uniqueYears} computeStagiaireStatsForYear={statHooks.computeStagiaireStatsForYear} requests={requestHooks.requests} />} />
            <Route path="list" element={<List filteredStagiaires={filteredStagiaires} searchTerm={searchTerm} setSearchTerm={setSearchTerm} searchField={searchField} setSearchField={setSearchField} handleEdit={stagiaireHooks.handleEdit} handleDelete={stagiaireHooks.handleDelete} downloadCSV={() => downloadCSV(stagiaireHooks.stagiaires)} />} />
            <Route path="add" element={<AddForm form={stagiaireHooks.form} setForm={stagiaireHooks.setForm} errors={stagiaireHooks.errors} setErrors={stagiaireHooks.setErrors} handleChange={stagiaireHooks.handleChange} handleSubmit={stagiaireHooks.handleSubmit} editingId={stagiaireHooks.editingId} setEditingId={stagiaireHooks.setEditingId} />} />
            <Route path="stats" element={<Stat statForm={statHooks.statForm} statErrors={statHooks.statErrors} statResult={statHooks.statResult} selectedYears={statHooks.selectedYears} multiResult={statHooks.multiResult} uniqueYears={uniqueYears} handleStatCompare={statHooks.handleStatCompare} handleStatChange={statHooks.handleStatChange} handleStatCompareMultiple={statHooks.handleStatCompareMultiple} clearMultiSelection={statHooks.clearMultiSelection} toggleYearSelection={statHooks.toggleYearSelection} exportMultiCSV={statHooks.exportMultiCSV} />} />
            <Route path="requests" element={<Request requestForm={requestHooks.requestForm} setRequestForm={requestHooks.setRequestForm} requestErrors={requestHooks.requestErrors} requests={requestHooks.requests} setRequests={requestHooks.setRequests} handleRequestSubmit={requestHooks.handleRequestSubmit} handleRequestChange={requestHooks.handleRequestChange} />} />
            <Route path="nationalities" element={<NationalitiesStat stagiaires={stagiaireHooks.stagiaires} />} />
            <Route path="submissions" element={<AdminSubmissions submissions={submissionHooks.submissions} />} />
            <Route path="messages" element={<AdminMessages messageHooks={messageHooks} user={user} stagiaires={stagiaireHooks.stagiaires} />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
        </Route>

        {/* Stagiaire Routes */}
        <Route element={<ProtectedRoute user={user} allowedRoles={['stagiaire', 'admin']} />}>
            <Route path="/stagiaire" element={<AppLayout user={user} onLogout={handleLogout} />}>
                <Route path="submit-work" element={<SubmitWork user={user} submissionHooks={submissionHooks} />} />
                <Route path="messages" element={<StagiaireMessages messageHooks={messageHooks} user={user} />} />
                <Route index element={<Navigate to="submit-work" replace />} />
            </Route>
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? '/admin' : '/stagiaire') : '/login'} replace />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
