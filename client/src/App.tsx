import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Navbar } from "./components/navbar";
import LenisScroll from "./components/lenis-scroll"
import { Footer } from "./components/footer"
import { Home } from "./pages/Home"
import { PropertiesSearch } from "./pages/PropertiesSearch"
import { ProfileSettings } from "./pages/ProfileSettings"
import { Dashboard } from "./pages/Dashboard"
import { Login } from "./pages/Login"
import { Toaster } from "react-hot-toast"

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';

  return (
    <>
      <LenisScroll />
      {!isAuthPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/properties" element={<PropertiesSearch />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      {!isAuthPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#18181b', color: '#fff' } }} />
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

export default App
