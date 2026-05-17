import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DonateFoodPage from './pages/DonateFoodPage';
import WorkerDashboard from './pages/WorkerDashboard';
import DonateMoneyPage from './pages/DonateMoneyPage';
import AdminDashboard from './pages/AdminDashboard';
import NGODashboard from './pages/NGODashboard';
import UserProfilePage from './pages/UserProfilePage';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { FoodProvider } from './context/FoodContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <FoodProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen flex flex-col font-sans overflow-x-hidden dark:bg-slate-900 transition-colors duration-300">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/donate-money" element={<DonateMoneyPage />} />
                  
                  {/* Protected Routes */}
                  <Route path="/donate-food" element={<ProtectedRoute allowedRoles={['donor', 'worker', 'admin']}><DonateFoodPage /></ProtectedRoute>} />
                  <Route path="/worker" element={<ProtectedRoute allowedRoles={['worker', 'admin']}><WorkerDashboard /></ProtectedRoute>} />
                  <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
                  <Route path="/ngo" element={<ProtectedRoute allowedRoles={['ngo', 'admin']}><NGODashboard /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><UserProfilePage /></ProtectedRoute>} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </FoodProvider>
    </ThemeProvider>
  );
}

export default App;
