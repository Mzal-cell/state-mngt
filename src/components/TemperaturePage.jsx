import { useState } from "react";

// Child 1: The Input
function TemperatureInput({ celsius, onChange }) {
  return (
    <div className="input-group">
      <label>Enter Celsius: </label>
      <input
        type="number"
        value={celsius}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

// Child 2: The Display
function TemperatureDisplay({ celsius }) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return (
    <div className="display-card">
      <p>Celsius: <strong>{celsius}°C</strong></p>
      <p>Fahrenheit: <strong>{fahrenheit.toFixed(1)}°F</strong></p>
    </div>
  );
}

// Parent: The Controller
export default function TemperaturePage() {
  const [celsius, setCelsius] = useState(20);

  return (
    <div className="container">
      <h2>Temperature Converter</h2>
      <TemperatureInput celsius={celsius} onChange={setCelsius} />
      <hr />
      <TemperatureDisplay celsius={celsius} />
    </div>
  );
}