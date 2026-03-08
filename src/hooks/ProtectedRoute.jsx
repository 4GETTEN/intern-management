import { Navigate, Outlet } from 'react-router-dom';

/**
 * A component to protect routes based on user authentication and role.
 * @param {{
 *   user: object | null,
 *   allowedRoles: Array<string>,
 *   redirectPath?: string
 * }} props
 */
export default function ProtectedRoute({ user, allowedRoles, redirectPath = '/login' }) {
  if (!user) {
    // If no user, redirect to login
    return <Navigate to={redirectPath} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // If user role is not allowed, redirect to their default dashboard
    const homePath = user.role === 'admin' ? '/admin/dashboard' : '/stagiaire/submit-work';
    return <Navigate to={homePath} replace />;
  }

  return <Outlet />;
}