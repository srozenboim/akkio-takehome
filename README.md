# Color Swatch Generator

A React application that generates color swatches by fetching unique color names from [The Color API](https://www.thecolorapi.com/docs) for a given saturation and lightness across all hue values.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)


## Design Choices

The application was designed with simplicity and efficiency in mind. Since The Color API doesn't support querying by fixed saturation and lightness values, I implemented an iterative approach that samples colors across the full hue spectrum (0° to 360°) while keeping saturation and lightness constant. To optimize performance and ensure unique results, I used a JavaScript `Map` keyed by color name to track the first occurrence of each unique color, which automatically handles deduplication and preserves the API's response order.
