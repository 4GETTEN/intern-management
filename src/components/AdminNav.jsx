import { FiHome, FiUsers, FiPlusCircle, FiBarChart2, FiFileText, FiGlobe, FiInbox } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';

const adminItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/admin/list', label: 'Liste Stagiaires', icon: FiUsers },
    { path: '/admin/add', label: 'Ajouter', icon: FiPlusCircle },
    { path: '/admin/stats', label: 'Statistiques', icon: FiBarChart2 },
    { path: '/admin/submissions', label: 'Travaux Reçus', icon: FiFileText },
    { path: '/admin/messages', label: 'Messagerie', icon: FiInbox },
    { path: '/admin/requests', label: 'Demandes Budget', icon: FiFileText },
    { path: '/admin/nationalities', label: 'Nationalités', icon: FiGlobe },
];

export default function AdminNav() {
  return (
    <nav className="space-y-1">
      {adminItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : 'nav-item-inactive'}`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}