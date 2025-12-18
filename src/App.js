import React from 'react';
import './App.css';
import EarthquakeDashboard from './components/EarthquakeDashboard';

function App() {
  return (
    <div className="App">
      <h1>Disaster News & Analytics Portal</h1>
      <p>Earthquake activity in the Philippines</p>
      <EarthquakeDashboard />
    </div>
  );
}

export default App;
