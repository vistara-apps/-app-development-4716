import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../context/UserContext';
import { Home, User, Settings } from 'lucide-react';

const Header = () => {
  const { user, login, logout } = useUser();
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ name: '', email: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginForm.name && loginForm.email) {
      login(loginForm);
      setShowLogin(false);
      setLoginForm({ name: '', email: '' });
      navigate('/dashboard');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      padding: '16px 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#667eea',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <Home size={28} />
          RoomRevo
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-secondary">
                Dashboard
              </Link>
              <Link to="/subscription" className="btn btn-secondary">
                Subscription
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <ConnectButton />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <User size={20} />
                  <span>{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="btn btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '14px' }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <ConnectButton />
              <button
                onClick={() => setShowLogin(true)}
                className="btn btn-primary"
              >
                Get Started
              </button>
            </>
          )}
        </nav>
      </div>

      {showLogin && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div className="card" style={{ width: '400px', margin: '20px' }}>
            <h2 className="mb-4">Get Started with RoomRevo</h2>
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: '16px' }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={loginForm.name}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, name: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                  required
                />
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Start Designing
                </button>
                <button
                  type="button"
                  onClick={() => setShowLogin(false)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;