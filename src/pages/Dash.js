


import React, { useState, useEffect } from 'react';
import './dash.css';

import PresenceAlert from '../components/PresenceAlert';
import TimeChart from '../components/TimeChart';

function Dash() {
  const [presence, setPresence] = useState(false);
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [history, setHistory] = useState([]); // array of { time: Date, temp, humid }

  // fetch stats from backend
  const fetchStats = () => {
    fetch('http://localhost:5000/stats')
      .then((r) => r.json())
      .then((json) => {
        setPresence(json.presenceDetected);
        if (json.currentTemp !== null && json.currentHumidity !== null) {
          setTemperature(json.currentTemp);
          setHumidity(json.currentHumidity);
          setHistory((h) => {
            const now = new Date();
            // append new entry with actual Date object
            const newHist = [...h, { time: now, temp: json.currentTemp, humid: json.currentHumidity }];
            // keep entries within last hour
            const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
            return newHist.filter((e) => e.time >= oneHourAgo);
          });
        }
      })
      .catch((err) => console.error('fetch stats', err));
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Smart Door Dashboard</h1>
        <div className="presence-inline">
          <PresenceAlert present={presence} />
        </div>
      </div>

      <div className="status-cards">
        <div className="card">
          <h2>Temperature</h2>
          <div className="temperature">
            {temperature !== null ? `${temperature.toFixed(1)}°C` : '--'}
          </div>
        </div>

        <div className="card">
          <h2>Humidity</h2>
          <div className="humidity">
            {humidity !== null ? `${humidity.toFixed(1)}%` : '--'}
          </div>
        </div>
      </div>

      <div className="time-graphs">
        <div className="chart-card">
          <TimeChart
            data={history.map((e) => ({ ...e, time: e.time.toLocaleTimeString() }))}
            dataKey="temp"
            color="#ff4d4f"
            title="Temperature Over Time (last hour)"
          />
        </div>
        <div className="chart-card">
          <TimeChart
            data={history.map((e) => ({ ...e, time: e.time.toLocaleTimeString() }))}
            dataKey="humid"
            color="#1890ff"
            title="Humidity Over Time (last hour)"
          />
        </div>
      </div>
    </div>
  );
}

export default Dash;