import React, { useState } from 'react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import { Sun, Moon } from 'lucide-react';

function App() {
  const [page, setPage] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? 'dark bg-slate-900 text-white min-h-screen transition-all' : 'bg-pink-50 text-slate-800 min-h-screen transition-all'}>
      {/* Navbar Global */}
      <nav className="p-4 flex justify-between items-center shadow-md bg-white dark:bg-slate-800 transition-colors">
        <h1 className="text-2xl font-black text-pink-500 tracking-wider cursor-pointer" onClick={() => setPage('home')}>📸 MEMORY BOOTH</h1>
        <div className="flex items-center gap-4">
          <button onClick={toggleDarkMode} className="p-2 rounded-full bg-slate-100 dark:bg-slate-700">
            {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-slate-700" />}
          </button>
          {user && (
            <span className="font-bold text-xs px-3 py-1 bg-yellow-400 text-slate-900 rounded-full">
              ★ {user.tier} Tier
            </span>
          )}
          {user?.role === 'admin' && (
            <button onClick={() => setPage('admin')} className="text-sm font-semibold text-blue-500">Admin</button>
          )}
          {user ? (
            <button onClick={() => { localStorage.clear(); setUser(null); setPage('home'); }} className="text-sm font-semibold text-red-500">Logout</button>
          ) : (
            <button onClick={() => setPage('dashboard')} className="px-4 py-2 bg-pink-500 text-white rounded-xl font-bold shadow-md hover:scale-105 transition-transform">Mulai Foto</button>
          )}
        </div>
      </nav>

      {/* Page Routing */}
      <main className="container mx-auto px-4 py-6">
        {page === 'home' && <Home setPage={setPage} />}
        {page === 'dashboard' && <Dashboard user={user} setUser={setUser} />}
        {page === 'admin' && <AdminPanel />}
      </main>
    </div>
  );
}

export default App;