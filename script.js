const API_KEY = 'YOUR_API_KEY_HERE'; // Get from openweathermap.org
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMsg = document.getElementById('errorMsg');
const weatherInfo = document.getElementById('weatherInfo');

// Event listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    fetchWeather(city);
}

async function fetchWeather(city) {
    try {
        hideError();
        const response = await fetch(`${API_URL}?q=${city}&units=metric&appid=${API_KEY}`);

        if (!response.ok) {
            throw new Error(response.status === 404 ? 'City not found' : 'Failed to fetch weather');
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        showError(error.message);
        hideWeather();
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('temp').textContent = Math.round(data.main.temp);
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('feels-like').textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;

    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(data.wind.speed)} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;

    showWeather();
    cityInput.value = '';
}

function showWeather() {
    weatherInfo.classList.add('show');
}

function hideWeather() {
    weatherInfo.classList.remove('show');
}

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
}

function hideError() {
    errorMsg.classList.remove('show');
}
