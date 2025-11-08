// src/App.jsx
import { Routes, Route, Link } from 'react-router-dom';
import ProtectedRoute from './component/ProtectedRoute';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: '#f8f9fa', minHeight: '100vh' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          borderBottom: '1px solid #e0e0e0',
          background: '#ffffff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
        }}
      >
        {/* Logo / Brand */}
        <Link
          to="/"
          style={{
            fontSize: 22,
            fontWeight: 700,
            textDecoration: 'none',
            color: '#007bff',
            letterSpacing: '0.5px',
          }}
        >
          symbi-canvo
        </Link>

        {/* Navigation */}
        <nav style={{ display: 'flex', gap: 16 }}>
          {user ? (
            <>
              <span style={{ color: '#333' }}>Hello, {user.name}</span>
              <button
                onClick={logout}
                style={{
                  background: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  textDecoration: 'none',
                  color: '#333',
                  padding: '6px 12px',
                  borderRadius: 6,
                  transition: '0.2s',
                }}
              >
                Login
              </Link>
              <Link
                to="/signup"
                style={{
                  textDecoration: 'none',
                  color: '#fff',
                  background: '#007bff',
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontWeight: 500,
                }}
              >
                Signup
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Routes */}
      <main style={{ padding: '20px 0' }}>
        <Routes>
          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            {/* Both "/" and "/home" render Home.jsx */}
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
          </Route>

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Fallback 404 */}
          <Route
            path="*"
            element={
              <div style={{ textAlign: 'center', marginTop: 100 }}>
                <h2>404 - Page Not Found</h2>
                <p>Oops! The page you’re looking for doesn’t exist.</p>
                <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>
                  Go Back Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
