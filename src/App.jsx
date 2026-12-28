import { Navigate, Route, Routes } from 'react-router';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import FormBalita from './pages/FormBalita.jsx';

import Toddler from './pages/Toddler.jsx';
import OrangTuaPage from './pages/OrangTuaPage.jsx';
import Register from './pages/Register.jsx';
import FormData from './pages/FormData.jsx';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import User from './pages/User.jsx';
import KelolaUser from './pages/KelolaUser.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        {/* Halaman publik */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Halaman khusus Admin */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<Admin />} />
          <Route path="/form-data" element={<FormData />} />
          <Route path="/toddler/:id/ubah" element={<FormData />} />
          <Route path="/kelola-user" element={<KelolaUser />} />
        </Route>

        {/* Halaman khusus User */}
        <Route element={<ProtectedRoute allowedRoles={['user']} />}>
          <Route path="/user" element={<User />} />
        </Route>

        {/* Halaman tambah balita untuk Admin dan User */}
        <Route element={<ProtectedRoute allowedRoles={['admin', 'user']} />}>
          <Route path="/toddler" element={<Toddler />} />
          <Route path="/toddler/tambah" element={<FormBalita />} />
          <Route path="/orangtua" element={<OrangTuaPage />} />
        </Route>

        {/* Halaman tidak ditemukan */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Route>
    </Routes>
  );
}
