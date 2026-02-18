import { useState, useCallback, useEffect } from 'react';
import { LC, SC, UC, NC } from './pages/passChar'; // NC for Numbers: '0123456789'
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });

  const generatePassword = useCallback(() => {
    let charset = '';
    if (options.uppercase) charset += UC;
    if (options.lowercase) charset += LC;
    if (options.symbols) charset += SC;
    if (options.numbers) charset += NC;

    if (charset === '') {
      alert("Please select at least one character type!");
      return;
    }

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * charset.length);
      generatedPassword += charset.charAt(index);
    }
    setPassword(generatedPassword);
  }, [length, options]);

  // Auto-generate on first load
  useEffect(() => {
    generatePassword();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyToClipboard = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      alert("Password copied to clipboard!"); 
    }
  };

  return (
    <div className="app-container">
      <div className="generator-card">
        <h2 className="title">Password Generator</h2>
        
        <div className="display-container">
          <input 
            type="text" 
            value={password} 
            readOnly 
            placeholder="P4ssw0rd!"
            className="password-display"
          />
          <button className="copy-btn" onClick={copyToClipboard} title="Copy Password">
            Copy
          </button>
        </div>

        <div className="settings-container">
          <div className="setting-item">
            <label>Length: <span className="length-val">{length}</span></label>
            <input 
              type="range" 
              min="6" 
              max="30" 
              value={length} 
              onChange={(e) => setLength(e.target.value)}
              className="range-slider"
            />
          </div>

          <div className="options-grid">
            <label className="checkbox-container">
              Uppercase
              <input type="checkbox" checked={options.uppercase} onChange={() => setOptions({...options, uppercase: !options.uppercase})} />
              <span className="checkmark"></span>
            </label>
            <label className="checkbox-container">
              Lowercase
              <input type="checkbox" checked={options.lowercase} onChange={() => setOptions({...options, lowercase: !options.lowercase})} />
              <span className="checkmark"></span>
            </label>
            <label className="checkbox-container">
              Numbers
              <input type="checkbox" checked={options.numbers} onChange={() => setOptions({...options, numbers: !options.numbers})} />
              <span className="checkmark"></span>
            </label>
            <label className="checkbox-container">
              Symbols
              <input type="checkbox" checked={options.symbols} onChange={() => setOptions({...options, symbols: !options.symbols})} />
              <span className="checkmark"></span>
            </label>
          </div>
        </div>

        <button className="generate-btn" onClick={generatePassword}>
          Generate New Password
        </button>
      </div>
    </div>
  );
}

export default App;