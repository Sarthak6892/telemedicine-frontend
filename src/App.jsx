import { useState, useCallback } from 'react';
import HomePage       from './pages/HomePage';
import AnalysisPage   from './pages/AnalysisPage';
import ResultsPage    from './pages/ResultsPage';
import DashboardPage  from './pages/DashboardPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AddDoctorPage  from './pages/admin/AddDoctorPage';
import ProtectedRoute from './components/ProtectedRoute';
import Toast          from './components/Toast';
import { isLoggedIn, logout } from './services/api';

const navItems = [
  { id: 'home',      label: 'Home'      },
  { id: 'analysis',  label: 'Analyze'   },
  { id: 'results',   label: 'Results'   },
  { id: 'dashboard', label: 'Dashboard' },
];

const App = () => {
  const [page, setPage]                 = useState('home');
  const [result, setResult]             = useState(null);
  const [lastSymptoms, setLastSymptoms] = useState('');
  const [loggedIn, setLoggedIn]         = useState(isLoggedIn());
  const [toast, setToast]               = useState(null);

  const handleResult = (data, symptoms) => {
    setResult(data);
    setLastSymptoms(symptoms);
    setPage('results');
  };

  const handleRetry = () => { setPage('analysis'); setResult(null); };

  const handleAddDoctorClick = () => {
    if (isLoggedIn()) {
      setPage('add-doctor');
    } else {
      setPage('admin-login');
    }
  };

  const handleLoginSuccess = () => {
    setLoggedIn(true);
    setPage('add-doctor');
    showToast('Welcome back, Admin!', 'success');
  };

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setPage('home');
    showToast('Logged out successfully.', 'success');
  };

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const isAdminPage = page === 'admin-login' || page === 'add-doctor';

  return (
    <div style={{
      minHeight: '100vh',
      background: isAdminPage ? '#D6E6FF' : '#D6E6FF',
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .nav-btn:hover { background: #C7DEFF !important; color: #1A3A6B !important; }
        .nav-btn.active { background: #2563EB !important; color: #fff !important; border-color: #2563EB !important; }
        .add-doc-btn:hover { background: #166534 !important; transform: translateY(-1px); }
        .logout-btn:hover { background: #FFF1F2 !important; border-color: #FECDD3 !important; color: #9F1239 !important; }
      `}</style>

      {/* Navbar — hidden on login page */}
      {page !== 'admin-login' && (
        <div style={{ background: '#EAF3FF', borderBottom: '1.5px solid #C7DEFF' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
            <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '64px', flexWrap: 'wrap' }}>

              {/* Brand */}
              <div
                onClick={() => setPage('home')}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: 'auto', cursor: 'pointer' }}
              >
                <div style={{
                  width: '36px', height: '36px', background: '#2563EB',
                  borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 16 16">
                    <path d="M8 2v12M2 8h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </div>
                <span style={{ fontFamily: "'DM Serif Display',Georgia,serif", fontSize: '22px', color: '#1A3A6B', fontWeight: 400 }}>
                  MediAI
                </span>
              </div>

              {/* Nav links */}
              {navItems.map((item) => (
                <button
                  key={item.id}
                  className={`nav-btn${page === item.id ? ' active' : ''}`}
                  onClick={() => setPage(item.id)}
                  style={{
                    background:   page === item.id ? '#2563EB' : 'transparent',
                    color:        page === item.id ? '#fff'     : '#2A5298',
                    border:       '1.5px solid ' + (page === item.id ? '#2563EB' : '#A8C8FF'),
                    borderRadius: '10px', padding: '8px 20px',
                    fontSize: '14px', fontWeight: 500,
                    cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s',
                  }}
                >
                  {item.label}
                </button>
              ))}

              {/* Divider */}
              <div style={{ width: '1.5px', height: '24px', background: '#C7DEFF', margin: '0 4px' }} />

              {/* Add Doctor button */}
              <button
                className="add-doc-btn"
                onClick={handleAddDoctorClick}
                style={{
                  background: '#16A34A', color: '#fff',
                  border: 'none', borderRadius: '10px',
                  padding: '8px 18px', fontSize: '14px', fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'inherit',
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  transition: 'all 0.15s',
                  boxShadow: '0 2px 8px rgba(22,163,74,0.25)',
                }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                Add Doctor
              </button>

              {/* Logout — only when logged in */}
              {loggedIn && (
                <button
                  className="logout-btn"
                  onClick={handleLogout}
                  style={{
                    background: 'transparent', color: '#BE123C',
                    border: '1.5px solid #FECDD3', borderRadius: '10px',
                    padding: '8px 16px', fontSize: '13px', fontWeight: 500,
                    cursor: 'pointer', fontFamily: 'inherit',
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    transition: 'all 0.15s',
                  }}
                >
                  <svg width="13" height="13" fill="none" viewBox="0 0 14 14">
                    <path d="M9 1H5a2 2 0 00-2 2v8a2 2 0 002 2h4M11 5l2 2-2 2M7 7h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Logout
                </button>
              )}

            </nav>
          </div>
        </div>
      )}

      {/* Page content */}
      <div style={{
        maxWidth: page === 'admin-login' ? '100%' : '1200px',
        margin: '0 auto',
        padding: page === 'admin-login' ? '0' : '36px 32px 60px',
      }}>
        {page === 'home'        && <HomePage      onNavigate={setPage} />}
        {page === 'analysis'    && <AnalysisPage  onResult={handleResult} />}
        {page === 'results'     && <ResultsPage   result={result} symptoms={lastSymptoms} onRetry={handleRetry} />}
        {page === 'dashboard'   && <DashboardPage />}
        {page === 'admin-login' && (
          <AdminLoginPage
            onSuccess={handleLoginSuccess}
            onNavigate={setPage}
          />
        )}
        {page === 'add-doctor' && (
          <ProtectedRoute onRedirect={setPage}>
            <AddDoctorPage
              onNavigate={setPage}
              onShowToast={showToast}
            />
          </ProtectedRoute>
        )}
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default App;