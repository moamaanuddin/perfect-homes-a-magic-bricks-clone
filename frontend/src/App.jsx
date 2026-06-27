import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import HomePage from './pages/HomePage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import './index.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <Link to="/" className="logo">
          <Home size={28} />
          PerfectHomes
        </Link>
        <div>
        </div>
      </nav>
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/property/:id" element={<PropertyDetailsPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
