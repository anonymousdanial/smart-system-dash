import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function TimeChart({ data, dataKey, color, title }) {
  return (
    <div style={{ width: '100%', height: 220 }}>
      <h3 style={{ color: '#f0f0f0', marginBottom: 8 }}>{title}</h3>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            tick={{ fill: '#f0f0f0', angle: 0, fontSize: 10 }}
            tickCount={5}
          />
          <YAxis tick={{ fill: '#f0f0f0', fontSize: 10 }} />
          <Tooltip labelStyle={{ color: '#000' }} />
          <Line type="monotone" dataKey={dataKey} stroke={color} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TimeChart;