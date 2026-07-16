import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Login } from './pages/Login';
import { AdminLayout } from './layout/AdminLayout';
import { Dashboard } from './pages/Dashboard';
import { Properties } from './pages/Properties';
import { AddProperty } from './pages/AddProperty';
import { Users } from './pages/Users';
import { Agents } from './pages/Agents';
import { Settings } from './pages/Settings';
import { Toaster } from 'react-hot-toast';

function App() {
    return (
        <AuthProvider>
            <Toaster position="bottom-right" toastOptions={{ style: { background: '#18181b', color: '#fff' } }} />
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    
                    <Route path="/" element={<AdminLayout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="properties" element={<Properties />} />
                        <Route path="properties/add" element={<AddProperty />} />
                        <Route path="properties/edit/:id" element={<AddProperty />} />
                        <Route path="users" element={<Users />} />
                        <Route path="agents" element={<Agents />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                    
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
