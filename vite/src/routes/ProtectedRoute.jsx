import React from 'react';
import { Navigate } from 'react-router-dom';
import { useKeycloak } from '../service/KeycloakContext';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const { authenticated, userRoles } = useKeycloak();

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // If no roles specified → allow everyone
  if (!allowedRoles || allowedRoles.length === 0) {
    return children;
  }

  // Check if user has at least one allowed role
  const hasAccess = allowedRoles.some((role) => userRoles.includes(role));

  if (!hasAccess) {
    return <div>You do not have permission to view this page.</div>;
  }

  return children;
};

export default ProtectedRoute;
