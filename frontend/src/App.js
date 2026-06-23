import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SignDocument from './pages/SignDocument';
import PlaceSignature from './pages/PlaceSignature';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sign" element={<SignDocument />} />
        <Route path="/place-signature" element={<PlaceSignature />} />
      </Routes>
    </Router>
  );
}

export default App;