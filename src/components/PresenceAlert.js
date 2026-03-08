import React from 'react';
import './Alert.css';

function PresenceAlert({ present }) {
  const color = present ? 'red' : 'green';
  const text = present ? 'Presence detected' : 'No presence';
  return (
    <div className="alert-dot">
      <span className="dot" style={{ backgroundColor: color }} />
      <span>{text}</span>
    </div>
  );
}

export default PresenceAlert;
