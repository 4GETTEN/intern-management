import { FiSend, FiMessageSquare } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';

const stagiaireItems = [
  { path: '/stagiaire/submit-work', label: 'Soumettre Travail', icon: FiSend },
  { path: '/stagiaire/messages', label: 'Messagerie', icon: FiMessageSquare },
];

export default function StagiaireNav() {
  return (
    <nav className="space-y-1">
      {stagiaireItems.map((item) => {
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