import { useState, useEffect } from 'react';

export default function TemperatureDisplay({ celsius }) {
  const [fahrenheit, setFahrenheit] = useState((celsius * 9) / 5 + 32);

    useEffect(() => {
      setFahrenheit((celsius * 9) / 5 + 32);
    }, [celsius]);

  return (
    <div className="display-card">
      <p>Celsius: <strong>{celsius}°C</strong></p>
      <p>Fahrenheit: <strong>{fahrenheit.toFixed(1)}°F</strong></p>
    </div>
  );
}