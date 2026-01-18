import './App.css';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import VehicleList from './components/VehicleList';
import SpecialOperations from './components/SpecialOperations';
import FileImport from './components/FileImport';
import { useState } from 'react';
import API_CONFIG from './config/api';

function AppHeader() {
  const location = useLocation();
  const [searchId, setSearchId] = useState('');
  const [foundVehicle, setFoundVehicle] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearchById = async () => {
    if (!searchId) return;

    setSearchError('');
    setFoundVehicle(null);

    try {
      setSearchLoading(true);
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.VEHICLE}/${searchId}`, {
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`Транспортное средство с ID ${searchId} не найдено`);
      }

      const vehicle = await response.json();
      setFoundVehicle(vehicle);
    } catch (err) {
      setSearchError(err.message);
      setFoundVehicle(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const showSearch = location.pathname === '/';

  return (
    <header className="app-header">
      <div className="brand">Лабораторная работа по Информационным системам</div>
      <div className="header-content">
        {showSearch && (
          <div className="header-search">
            <input
              type="number"
              placeholder="Поиск по ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearchById()}
              className="search-input"
            />
            <button onClick={handleSearchById} className="btn btn-search" disabled={searchLoading}>
              {searchLoading ? '...' : 'Найти'}
            </button>
            {searchError && <span className="search-error">{searchError}</span>}
          </div>
        )}
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Коллекция
          </NavLink>
          <NavLink to="/special-operations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Специальные операции
          </NavLink>
          <NavLink to="/import" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Импорт файла
          </NavLink>
        </nav>
      </div>
      {foundVehicle && showSearch && (
        <div className="search-result-popup">
          <button className="close-popup" onClick={() => setFoundVehicle(null)}>×</button>
          <h4>Найдено: {foundVehicle.name}</h4>
          <p><strong>ID:</strong> {foundVehicle.id}</p>
          <p><strong>Номер регистрации:</strong> {foundVehicle.registrationNumber || '—'}</p>
          <p><strong>Тип:</strong> {foundVehicle.type}</p>
        </div>
      )}
    </header>
  );
}

function App() {
  return (
    <Router>
      <div className="app-shell">
        <AppHeader />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<VehicleList />} />
            <Route path="/special-operations" element={<SpecialOperations />} />
            <Route path="/import" element={<FileImport />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
