import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';
import ProtectedRoute from './ProtectedRoute';

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

// utilities routing
const UtilsTypography = Loadable(lazy(() => import('views/utilities/Typography')));
const UtilsColor = Loadable(lazy(() => import('views/utilities/Color')));
const UtilsShadow = Loadable(lazy(() => import('views/utilities/Shadow')));
const Payslip = Loadable(lazy(() => import('views/payroll/payslips')));
const SalaryRequest = Loadable(lazy(() => import('views/finance/salaryrequest')));

// sample page routing
const SamplePage = Loadable(lazy(() => import('views/sample-page')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'typography',
      element: (
        <ProtectedRoute allowedRoles={['admin']}>
          <UtilsTypography />
        </ProtectedRoute>
      )
    },
    {
      path: '/salary-advance',
      element: <SalaryRequest />
    },
    {
      path: '/payslips',
      element: <Payslip />
    },
    {
      path: 'color',
      element: <UtilsColor />
    },
    {
      path: 'shadow',
      element: <UtilsShadow />
    },
    {
      path: '/sample-page',
      element: (
        <ProtectedRoute allowedRoles={['user']}>
          <SamplePage />
        </ProtectedRoute>
      )
    }
  ]
};

export default MainRoutes;
