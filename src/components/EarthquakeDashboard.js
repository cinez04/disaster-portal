import React, { useEffect, useState } from 'react';
import EarthquakeChart from './EarthquakeChart';

function EarthquakeDashboard() {
  const [eq24h, setEq24h] = useState([]);
  const [eqMonthly, setEqMonthly] = useState([]);
  const [eqYearly, setEqYearly] = useState([]);

  // Philippines bounding box
  const minLat = 5, maxLat = 20, minLon = 115, maxLon = 130;

  const fetchData = async (startTime, setState) => {
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${startTime}&minlatitude=${minLat}&maxlatitude=${maxLat}&minlongitude=${minLon}&maxlongitude=${maxLon}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setState(data.features);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const today = new Date();

    // Last 24 hours
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    fetchData(yesterday.toISOString().split('T')[0], setEq24h);

    // Last 30 days
    const lastMonth = new Date(today);
    lastMonth.setDate(today.getDate() - 30);
    fetchData(lastMonth.toISOString().split('T')[0], setEqMonthly);

    // Last 365 days
    const lastYear = new Date(today);
    lastYear.setDate(today.getDate() - 365);
    fetchData(lastYear.toISOString().split('T')[0], setEqYearly);
  }, []);

  const renderList = (earthquakes) => (
    <ul>
      {earthquakes.map(eq => (
        <li key={eq.id}>
          <strong>Location:</strong> {eq.properties.place} |{' '}
          <strong>Magnitude:</strong> {eq.properties.mag} |{' '}
          <strong>Time:</strong> {new Date(eq.properties.time).toLocaleString()}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h2>Earthquakes in the Last 24 Hours</h2>
      {eq24h.length === 0 ? <p>No earthquakes recorded</p> : <>
        <EarthquakeChart earthquakes={eq24h} />
        {renderList(eq24h)}
      </>}

      <h2>Earthquakes in the Last 30 Days</h2>
      {eqMonthly.length === 0 ? <p>No earthquakes recorded</p> : <>
        <EarthquakeChart earthquakes={eqMonthly} />
        {renderList(eqMonthly)}
      </>}

      <h2>Earthquakes in the Last 365 Days</h2>
      {eqYearly.length === 0 ? <p>No earthquakes recorded</p> : <>
        <EarthquakeChart earthquakes={eqYearly} />
        {renderList(eqYearly)}
      </>}
    </div>
  );
}

export default EarthquakeDashboard;
