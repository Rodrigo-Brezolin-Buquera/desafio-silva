import { Navigate, useRoutes } from 'react-router-dom';


import { appRoutes } from './app';

export function Router() {
  return useRoutes([
    {
      path: '/',
      element: <Navigate to={"/home"} replace />,
    },
    ...appRoutes,
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
