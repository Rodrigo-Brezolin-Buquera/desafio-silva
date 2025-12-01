import { lazy, Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';


import { renderFallback } from '../components/fallback';


const HomePage = lazy(() => import('../../pages/home'));
const EditPage = lazy(() => import('../../pages/edit'));
const Layout = () => (
  <Suspense fallback={renderFallback}>
    <Outlet />
  </Suspense>
);

export const appRoutes = [
  {
    path: '/',          
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },

      { 
        path: 'home', 
        element: <HomePage />, 
        handle: { title: 'Home' }
      },

      { 
        path: 'editar/:id', 
        element: <EditPage />, 
        handle: { title: 'Editar' } 
      },
    ],
  },
];


