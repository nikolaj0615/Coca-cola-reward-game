import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/authentication/LoginPage';
import Home from "./pages/dashboard/pages/home/Home.tsx";
import Layout from "./pages/dashboard/Layout.tsx";
import Users from "./pages/dashboard/pages/users/Users.tsx";
import Clients from "./pages/dashboard/pages/clients/Clients.tsx";
import Codes from "./pages/dashboard/pages/codes/Codes.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import RoleRoute from "./components/RoleRoute.tsx";

function App() {
  return (
      <BrowserRouter>
          <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/admin" element={
                  <ProtectedRoute>
                      <Layout />
                  </ProtectedRoute>
              }>
                  <Route index element={<Home />} />
                  <Route path="users" element={
                      <RoleRoute allowedRoles={['administrator']}>
                          <Users />
                      </RoleRoute>
                  } />
                  <Route path="clients" element={<Clients />} />
                  <Route path="codes" element={<Codes />} />
              </Route>
              <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
      </BrowserRouter>
  );
}

export default App;