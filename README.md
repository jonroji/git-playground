# Weather App

A simple, clean weather application built with HTML, CSS, and JavaScript. Get real-time weather data for any city in the world.

## Features

- 🌍 Search weather by city name
- 🌡️ Display current temperature and "feels like" temperature
- 💧 Show humidity, wind speed, and pressure
- 📱 Responsive design for mobile and desktop
- 🎨 Beautiful gradient UI
- ⚡ Real-time data from OpenWeatherMap API

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- API key from [OpenWeatherMap](https://openweathermap.org/api)

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. Get an API key:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

3. Add your API key to `script.js`:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```

4. Open `index.html` in your browser

## Usage

1. Enter a city name in the search box
2. Click "Search" or press Enter
3. View the current weather information

## Project Structure

```
weather-app/
├── index.html       # HTML structure
├── styles.css       # Styling and layout
├── script.js        # JavaScript logic
└── README.md        # This file
```

## Technologies Used

- **HTML5** - Page structure
- **CSS3** - Styling with flexbox and grid
- **JavaScript ES6** - Weather data fetching and DOM manipulation
- **OpenWeatherMap API** - Weather data source

## Branches

This project uses multiple branches for development:

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - Feature branches
- `bugfix/*` - Bug fix branches

## License

MIT License - feel free to use this project for learning or personal use.

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## Future Enhancements

- [ ] 5-day forecast
- [ ] Multiple city comparison
- [ ] Weather alerts
- [ ] Dark mode
- [ ] Unit toggle (Celsius/Fahrenheit)
- [ ] Geolocation support
- [ ] Search history
