import React, { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

const ProfileSettings = lazy(() => import('./ProfileSettings'));
const AdminPanel = lazy(() => import('./AdminPanel'));

function App() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <Router>
      <div style={{ maxWidth: '600px', margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
        <h1 style={{ textAlign: 'center' }}>Lazy Load Demo</h1>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
          <button onClick={() => setShowSettings(true)}>Show Settings</button>
          <Link to="/admin">Go to Admin Panel</Link>
        </div>

        {showSettings && (
          <ErrorBoundary>
            <Suspense fallback={<p>Loading Settings...</p>}>
              <ProfileSettings />
            </Suspense>
          </ErrorBoundary>
        )}

        <Routes>
          <Route
            path="/admin"
            element={
              <ErrorBoundary>
                <Suspense fallback={<p>Loading Admin Panel...</p>}>
                  <AdminPanel />
                </Suspense>
              </ErrorBoundary>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
