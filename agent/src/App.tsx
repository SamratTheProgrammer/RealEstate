import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AgentLayout } from './layout/AgentLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Landing } from './pages/Landing';
import { About } from './pages/About';
import { Toaster } from 'react-hot-toast';

import { Customers } from './pages/Customers';
import { Properties } from './pages/Properties';
import { Profile } from './pages/Profile';

function App() {
    return (
        <AuthProvider>
            <Toaster position="bottom-right" toastOptions={{ style: { background: '#18181b', color: '#fff' } }} />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Login />} />
                    
                    <Route path="/dashboard" element={<AgentLayout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="customers" element={<Customers />} />
                        <Route path="properties" element={<Properties />} />
                        <Route path="profile" element={<Profile />} />
                    </Route>
                    
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
