import { useState } from 'react'
import './App.css'

const COLOR_API_BASE = 'https://www.thecolorapi.com';

function App() {
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);
  const [numberOfColors, setNumberOfColors] = useState(36);
  const [colors, setColors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uniqueColors, setUniqueColors] = useState([]);

  const fetchColorById = async (h, s, l) => {
    try {
      const hslValue = `${Math.round(h)},${s}%,${l}%`;
      const response = await fetch(`${COLOR_API_BASE}/id?hsl=${hslValue}&format=json`);
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Error fetching color for HSL(${h}, ${s}%, ${l}%):`, error);
      return null;
    }
  };

  const fetchAllColors = async () => {
    setLoading(true);
    setColors([]);
    setUniqueColors([]);
    
    const allColors = [];
    const uniqueColorsMap = new Map();
    const hueStart = 0;
    const hueEnd = 360;
    
    const hueStep = 360 / numberOfColors;
    
    for (let h = hueStart; h < hueEnd; h += hueStep) {
      const colorData = await fetchColorById(h, saturation, lightness);
      
      if (colorData) {
        allColors.push({
          hue: h,
          hex: colorData.hex?.value,
          name: colorData.name?.value,
          hsl: colorData.hsl?.value,
          exactMatch: colorData.name?.exact_match_name || false
        });
        
        const colorName = colorData.name?.value;
        if (colorName && !uniqueColorsMap.has(colorName)) {
          uniqueColorsMap.set(colorName, {
            name: colorName,
            hex: colorData.hex?.value,
            rgb: colorData.rgb?.value
          });
        }
        
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    setColors(allColors);
    setUniqueColors(Array.from(uniqueColorsMap.values()));
    setLoading(false);
  };

  return (
    <div className="app">
      <h1>Color Swatch Generator</h1>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="saturation">
            Saturation: {saturation}%
          </label>
          <input
            id="saturation"
            type="range"
            min="0"
            max="100"
            value={saturation}
            onChange={(e) => setSaturation(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label htmlFor="lightness">
            Lightness: {lightness}%
          </label>
          <input
            id="lightness"
            type="range"
            min="0"
            max="100"
            value={lightness}
            onChange={(e) => setLightness(Number(e.target.value))}
          />
        </div>

        <div className="control-group">
          <label htmlFor="numberOfColors">
            Number of Colors to Sample: {numberOfColors}
          </label>
          <input
            id="numberOfColors"
            type="range"
            min="12"
            max="360"
            value={numberOfColors}
            onChange={(e) => setNumberOfColors(Number(e.target.value))}
          />
          <small>
            Will fetch {numberOfColors} colors evenly spaced across the color spectrum
          </small>
        </div>

        <button onClick={fetchAllColors} disabled={loading}>
          {loading ? 'Fetching Colors...' : 'Fetch All Colors'}
        </button>
      </div>

      {loading && (
        <div className="loading">
          <p>Fetching colors... This may take a moment.</p>
        </div>
      )}

      {!loading && uniqueColors.length > 0 && (
        <div className="results">
          <div className="color-grid">
            {uniqueColors.map((color, index) => (
              <div key={index} className="color-item">
                <div 
                  className="color-square" 
                  style={{ backgroundColor: color.hex }}
                ></div>
                <div className="color-details">
                  <div className="color-name">{color.name}</div>
                  <div className="color-rgb">{color.rgb}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App
