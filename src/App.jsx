import { Routes, Route, Navigate } from 'react-router-dom';
import SiteLayout from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ContactPage from './pages/ContactPage';
import CertificatePage from './pages/CertificatePage';
import VideosPage from './pages/VideosPage';
import BagsPage from './pages/BagsPage';
import ExportRoute from './pages/ExportRoute';
import StaticPage from './pages/StaticPage';
import CreditsPage from './pages/CreditsPage';
import NotFound from './pages/NotFound';
import { staticPages } from './data/company';

import AdminLayout from './admin/layout/AdminLayout';
import AdminLogin from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import AdminProducts from './admin/pages/Products';
import AdminEnquiries from './admin/pages/Enquiries';
import AdminSettings from './admin/pages/Settings';

export default function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="certificate" element={<CertificatePage />} />
        <Route path="videos" element={<VideosPage />} />
        <Route path="bags" element={<BagsPage />} />
        <Route path="export" element={<ExportRoute />} />
        <Route path="credits" element={<CreditsPage />} />
        {Object.entries(staticPages).map(([key, [title, text, items]]) => (
          <Route key={key} path={key} element={<StaticPage title={title} text={text} items={items} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin */}
      <Route path="webadmin/login" element={<AdminLogin />} />
      <Route path="webadmin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}
