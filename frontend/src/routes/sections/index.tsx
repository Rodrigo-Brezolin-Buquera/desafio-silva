import { Navigate, useRoutes } from 'react-router-dom';


import { appRoutes } from './app';

export function Router() {
  return useRoutes([
    ...appRoutes,
    { path: '/404', element: <div>Not found</div> },
    { path: '*', element: <Navigate to="/404" replace /> }
  ]);
}