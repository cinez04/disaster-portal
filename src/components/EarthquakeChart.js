import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function EarthquakeChart({ earthquakes }) {
  // Count earthquakes by magnitude range (0-1,1-2,...6+)
  const magCounts = [0, 1, 2, 3, 4, 5, 6].map(i => ({
    mag: i === 6 ? '6+' : `${i}-${i + 1}`,
    count: earthquakes.filter(
      eq => (i === 6 ? eq.properties.mag >= 6 : eq.properties.mag >= i && eq.properties.mag < i + 1)
    ).length
  }));

  return (
    <div style={{ margin: '20px 0' }}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={magCounts}>
          <XAxis dataKey="mag" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#c0392b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default EarthquakeChart;
