import { useState } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import AddForm from './components/AddForm';
import Stat from './components/Stat';
import Request from './components/Request';
import List from './components/List';
import NationalitiesStat from './components/NationalitiesStat';
import Login from './components/Login';
import { useStagiaires } from './hooks/useStagiaires';
import { useRequests } from './hooks/useRequests';
import { useStats } from './hooks/useStats';
import { downloadCSV } from './utils';

// Main component of the trainee management application
export default function App() {
  // Login state
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('currentUser');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  // State for the active tab (dashboard, add, stat, request, list, nationalities)
  const [activeTab, setActiveTab] = useState("dashboard");

  // States for search in the list
  const [searchTerm, setSearchTerm] = useState('');
  const [searchField, setSearchField] = useState('nom');

  // States for the dashboard
  const [dashboardYear, setDashboardYear] = useState('');
  const [dashboardYearError, setDashboardYearError] = useState('');
  const [dashboardStats, setDashboardStats] = useState(null);

  // Custom hooks for state management
  const stagiaireHooks = useStagiaires();
  const requestHooks = useRequests(stagiaireHooks.stagiaires);
  const statHooks = useStats(stagiaireHooks.stagiaires);

  // Login handlers
  const handleLogin = (user) => {
    setUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  // Get unique years for quick access
  const uniqueYears = [...new Set(stagiaireHooks.stagiaires.map(s => {
    try {
      return new Date(s.dateStart).getFullYear();
    } catch {
      return null;
    }
  }).filter(Boolean))].sort((a, b) => b - a);

  // Filtered trainees for search
  const filteredStagiaires = stagiaireHooks.stagiaires.filter(s => {
    if (!searchTerm) return true;
    const fieldValue = s[searchField]?.toString().toLowerCase() || '';
    return fieldValue.includes(searchTerm.toLowerCase());
  });

  if (!user) {
    return <Login onLogin={handleLogin} stagiaires={stagiaireHooks.stagiaires} />;
  }

  return (
    <div className="app-container container-fluid p-0">
      <div className="row g-0 min-vh-100">
        <aside className="sidebar col-auto">
          <header className="app-header">
            <h1 className="app-title">🏢 Gestion des stagiaires</h1>
            <div className="user-info">
              <span>Connecté en tant que: {user.role === 'admin' ? 'Admin' : `${user.stagiaire.nom} ${user.stagiaire.prenom}`}</span>
              <button className="btn btn-sm btn-outline-danger ms-2" onClick={handleLogout}>Déconnexion</button>
            </div>
          </header>
          <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </aside>

        <main className="main-content col">
          {activeTab === "dashboard" && (
            <Dashboard
              stagiaires={stagiaireHooks.stagiaires}
              dashboardYear={dashboardYear}
              setDashboardYear={setDashboardYear}
              dashboardYearError={dashboardYearError}
              setDashboardYearError={setDashboardYearError}
              dashboardStats={dashboardStats}
              setDashboardStats={setDashboardStats}
              uniqueYears={uniqueYears}
              computeStagiaireStatsForYear={statHooks.computeStagiaireStatsForYear}
              requests={requestHooks.requests}
            />
          )}

          {activeTab === "add" && user.role === 'admin' && (
            <AddForm
              form={stagiaireHooks.form}
              setForm={stagiaireHooks.setForm}
              errors={stagiaireHooks.errors}
              setErrors={stagiaireHooks.setErrors}
              handleChange={stagiaireHooks.handleChange}
              handleSubmit={stagiaireHooks.handleSubmit}
              editingId={stagiaireHooks.editingId}
              setEditingId={stagiaireHooks.setEditingId}
              stagiaires={stagiaireHooks.stagiaires}
              setStagiaires={stagiaireHooks.setStagiaires}
            />
          )}

          {activeTab === "stat" && (
            <Stat
              statForm={statHooks.statForm}
              statErrors={statHooks.statErrors}
              statResult={statHooks.statResult}
              selectedYears={statHooks.selectedYears}
              multiResult={statHooks.multiResult}
              uniqueYears={uniqueYears}
              handleStatCompare={statHooks.handleStatCompare}
              handleStatChange={statHooks.handleStatChange}
              handleStatCompareMultiple={statHooks.handleStatCompareMultiple}
              clearMultiSelection={statHooks.clearMultiSelection}
              toggleYearSelection={statHooks.toggleYearSelection}
              exportMultiCSV={statHooks.exportMultiCSV}
            />
          )}

          {activeTab === "request" && (
            <Request
              requestForm={requestHooks.requestForm}
              setRequestForm={requestHooks.setRequestForm}
              requestErrors={requestHooks.requestErrors}
              setRequestErrors={requestHooks.setRequestErrors}
              requests={requestHooks.requests}
              setRequests={requestHooks.setRequests}
              handleRequestSubmit={requestHooks.handleRequestSubmit}
              handleRequestChange={requestHooks.handleRequestChange}
            />
          )}

          {activeTab === "nationalities" && (
            <NationalitiesStat stagiaires={stagiaireHooks.stagiaires} />
          )}

          {activeTab === "list" && (
            <List
              filteredStagiaires={filteredStagiaires}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              searchField={searchField}
              setSearchField={setSearchField}
              handleEdit={(id) => {
                stagiaireHooks.handleEdit(id);
                setActiveTab("add");
              }}
              handleDelete={stagiaireHooks.handleDelete}
              downloadCSV={() => downloadCSV(stagiaireHooks.stagiaires)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
