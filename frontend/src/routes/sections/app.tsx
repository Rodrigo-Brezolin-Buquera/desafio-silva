import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';


import { renderFallback } from '../components/fallback';


const HomePage = lazy(() => import('../../pages/home'));
const EditPage = lazy(() => import('../../pages/edit'));

const layoutContent = (
    <Suspense fallback={renderFallback}>
      <Outlet />
    </Suspense>
);

export const appRoutes = [
  {
    element: <>{layoutContent}</>,
    children: [
      { element: <Navigate to="/home" replace /> },
      {
        children: [
          { path: '/home', element: <HomePage />, index: true,  handle: {
            title: 'Home' }
          },
          { path: '/editar/:id', element: <EditPage />, index: true,  handle: {
            title: 'Home' }
          },
        ],
      }
     ],
  },
];

