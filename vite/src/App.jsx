import { RouterProvider } from 'react-router-dom';

// routing
import router from 'routes';

// project imports
import NavigationScroll from 'layout/NavigationScroll';

import ThemeCustomization from 'themes';

import { KeycloakProvider } from './service/KeycloakContext'

// auth provider

// ==============================|| APP ||============================== //

export default function App() {
  return (
    <ThemeCustomization>
      <NavigationScroll>
        <KeycloakProvider>
          <>
            <RouterProvider router={router} />
          </>
        </KeycloakProvider>
      </NavigationScroll>
    </ThemeCustomization>
  );
}
