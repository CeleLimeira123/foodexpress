import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/HomePage';
import ProtectedRoute from './ProtectedRoute';
import SEO from '../components/SEO';

const LoginPage = lazy(() => import('../pages/LoginPage'));
const OrdersPage = lazy(() => import('../pages/OrdersPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export default function AppRoutes() {
    return (
        <Suspense fallback={<section className="panel" role="status">Cargando...</section>}>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route index element={<HomePage />} />

                    <Route path="login" element={<LoginPage />} />

                    <Route element={<ProtectedRoute role="Administrador" />}>
                        <Route path="admin" element={<OrdersPage key="admin" admin />} />
                    </Route>

                    <Route element={<ProtectedRoute role="Invitado" />}>
                        <Route path="guest" element={<OrdersPage key="guest" admin={false} />} />
                    </Route>

                    <Route path="unauthorized" element={
                        <section className="panel">
                            <SEO title="Acceso denegado" description="Ruta restringida" />
                            <h1>Acceso denegado</h1>
                            <p>No tienes permisos para esta página.</p>
                            <Link to="/">Volver al inicio</Link>
                        </section>
                    } />

                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </Suspense>
    );
}
