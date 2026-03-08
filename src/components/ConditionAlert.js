import React from 'react';
import './Alert.css';

function ConditionAlert({ good }) {
  const color = good ? 'green' : 'orange';
  const text = good ? 'Conditions OK' : 'Conditions not good';
  return (
    <div className="alert-dot">
      <span className="dot" style={{ backgroundColor: color }} />
      <span>{text}</span>
    </div>
  );
}

export default ConditionAlert;
