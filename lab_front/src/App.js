import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VehicleList from './components/VehicleList';
import SpecialOperations from './components/SpecialOperations';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<VehicleList />} />
        <Route path="/special-operations" element={<SpecialOperations />} />
      </Routes>
    </Router>
  );
}

export default App;
