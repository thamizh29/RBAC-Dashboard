import React, { createContext, useContext, useEffect, useState } from 'react';
import { keycloakService } from './KeycloakService';

const KeycloakContext = createContext();
export const useKeycloak = () => useContext(KeycloakContext);

export const KeycloakProvider = ({ children }) => {
  const [keycloak, setKeycloak] = useState(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [userRoles, setUserRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initKeycloak = async () => {
      try {
        const keycloak = keycloakService.keycloak;
        const auth = await keycloak.init({
          onLoad: 'login-required',
          checkLoginIframe: false
        });

        if (auth) {
          const roles = keycloak.tokenParsed?.realm_access?.roles || [];
          console.log('User roles:', roles);
          setUserRoles(roles);
          setKeycloak(keycloak);
          setAuthenticated(true);
        } else {
          setAuthenticated(false);
        }
      } catch (err) {
        console.error('Keycloak init failed:', err);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initKeycloak();
  }, []);

  const logout = () => {
    if (keycloak) {
      keycloak.logout({
        redirectUri: window.location.origin // After logout, return to home
      });
      setAuthenticated(false);
      setUserRoles([]);
      setKeycloak(null);
    }
  };

  if (loading) return <div>Loading authentication...</div>;

  return (
    <KeycloakContext.Provider value={{ keycloak, authenticated, userRoles, logout }}>
      {authenticated ? children : <div>Authentication failed</div>}
    </KeycloakContext.Provider>
  );
};
