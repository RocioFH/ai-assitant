import { useState } from 'react';
import Login from './components/Login';
import AssistantChat from './components/AssistantChat';
import ScheduleMenu from './components/ScheduleMenu';
import CampusMap from './components/CampusMap';
import './App.css';

type Tab = 'assistant' | 'schedule' | 'map';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem('token')
  );
  const [employeeName, setEmployeeName] = useState(
    () => localStorage.getItem('employeeName') || ''
  );
  const [activeTab, setActiveTab] = useState<Tab>('assistant');

  const handleLogin = (_token: string, name: string) => {
    setIsLoggedIn(true);
    setEmployeeName(name);
    localStorage.setItem('employeeName', name);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('employeeName');
    setIsLoggedIn(false);
    setEmployeeName('');
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>🏢 Tata 4 Campus Assistant</h1>
        </div>
        <div className="header-right">
          <span className="user-name">👤 {employeeName}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${activeTab === 'assistant' ? 'active' : ''}`}
          onClick={() => setActiveTab('assistant')}
        >
          💬 Assistant
        </button>
        <button
          className={`nav-btn ${activeTab === 'schedule' ? 'active' : ''}`}
          onClick={() => setActiveTab('schedule')}
        >
          📅 Schedules & Menus
        </button>
        <button
          className={`nav-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={() => setActiveTab('map')}
        >
          🗺️ Campus Map
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'assistant' && <AssistantChat />}
        {activeTab === 'schedule' && <ScheduleMenu />}
        {activeTab === 'map' && <CampusMap />}
      </main>
    </div>
  );
}

export default App;
