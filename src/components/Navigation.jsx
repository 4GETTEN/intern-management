import React from 'react';
import { FiBarChart2, FiPlus, FiTrendingUp, FiFileText, FiList, FiGlobe } from 'react-icons/fi';

/**
 * Component for navigation between different sections of the application.
 * Provides buttons to switch between Dashboard, Ajouter, Stat, Requête, Liste, and Nationalities Stat views.
 */
export default function Navigation({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: FiBarChart2 },
    { id: "add", label: "Ajouter", icon: FiPlus },
    { id: "stat", label: "Statistiques", icon: FiTrendingUp },
    { id: "request", label: "Requêtes", icon: FiFileText },
    { id: "list", label: "Liste", icon: FiList },
    { id: "nationalities", label: "Nationalités", icon: FiGlobe },
  ];

  return (
    <nav className="w-64 bg-white dark:bg-secondary-900 border-r border-secondary-200 dark:border-secondary-800 p-6 shadow-large" role="navigation" aria-label="Main navigation">
      <div className="space-y-3">
        {navItems.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`nav-item ${
              activeTab === id ? 'nav-item-active' : 'nav-item-inactive'
            }`}
          >
            {React.createElement(icon, { className: `w-5 h-5 transition-transform duration-200 ${
              activeTab === id ? 'scale-110' : 'group-hover:scale-105'
            }` })}
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
