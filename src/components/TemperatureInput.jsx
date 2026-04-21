import { useState, useEffect } from 'react';

export default function TemperatureInput({ celsius, onChange }) {
  const [inputValue, setInputValue] = useState(celsius);

    useEffect(() => {
      setInputValue(celsius);
    }, [celsius]);

  return (
    <div className="input-group">
      <label>Enter Celsius: </label>
      <input
        type="number"
        value={inputValue}
        onChange={(e) => setInputValue(Number(e.target.value))}
        onBlur={() => onChange(inputValue)}
      />
    </div>
  );
}