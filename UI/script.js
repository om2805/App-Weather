let currentCity = 'Chandrapur';

async function fetchWeather(city) {
    const content = document.getElementById('content');
    content.innerHTML = '<div class="loading">Loading weather data...</div>';

    try {
        const response = await fetch(`http://localhost:8080/weather/${city}`);
        if (!response.ok) throw new Error('City not found');
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        content.innerHTML = `
            <div class="error card">
                <div class="error-message">Error: ${error.message}</div>
                <button class="retry-btn" onclick="fetchWeather('${city}')">Retry</button>
            </div>
        `;
    }
}

function displayWeather(data) {
    const { location, current, forecast } = data;
    const isNight = current.is_day === 0;

    document.body.className = isNight ? 'bg-night' : 'bg-day';

    const forecastHTML = forecast.forecastday.map(function(day, index) {
        const date = new Date(day.date);
        const dateStr = index === 0
            ? 'Today'
            : date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

        return `
            <div class="forecast-card">
                <div class="forecast-date">${dateStr}</div>
                <img src="https:${day.day.condition.icon}" class="forecast-icon" alt="${day.day.condition.text}">
                <div class="forecast-condition">${day.day.condition.text}</div>
                <div class="forecast-temps">
                    <span class="forecast-temp-high">${Math.round(day.day.maxtemp_c)}°</span>
                    <span class="forecast-temp-low">${Math.round(day.day.mintemp_c)}°</span>
                </div>
                <div class="forecast-rain">Rain: ${day.day.daily_chance_of_rain}%</div>
            </div>
        `;
    }).join('');

    const html = `
        <div class="card main-weather">
            <div class="location-info">
                <h1>${location.name}</h1>
                <p>${location.region}, ${location.country}</p>
                <div class="location-time">${location.localtime}</div>
            </div>
            <div class="weather-display">
                <div class="weather-icon-section">
                    <img src="https:${current.condition.icon}" class="weather-icon" alt="${current.condition.text}">
                    <div class="condition-text">${current.condition.text}</div>
                </div>
                <div class="temp-section">
                    <div class="main-temp">${Math.round(current.temp_c)}°</div>
                    <div class="feels-like">Feels like ${Math.round(current.feelslike_c)}°C</div>
                    <div class="temp-range">
                        <div class="temp-item">
                            <div class="temp-label">High</div>
                            <div class="temp-value">${Math.round(forecast.forecastday[0].day.maxtemp_c)}°</div>
                        </div>
                        <div class="temp-item">
                            <div class="temp-label">Low</div>
                            <div class="temp-value">${Math.round(forecast.forecastday[0].day.mintemp_c)}°</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="details-grid">
            <div class="detail-card">
                <div class="detail-header"><span>💨</span><span>Wind</span></div>
                <div class="detail-value">${current.wind_kph} km/h</div>
                <div class="detail-extra">${current.wind_dir}</div>
            </div>
            <div class="detail-card">
                <div class="detail-header"><span>💧</span><span>Humidity</span></div>
                <div class="detail-value">${current.humidity}%</div>
            </div>
            <div class="detail-card">
                <div class="detail-header"><span>👁️</span><span>Visibility</span></div>
                <div class="detail-value">${current.vis_km} km</div>
            </div>
            <div class="detail-card">
                <div class="detail-header"><span>🌡️</span><span>Pressure</span></div>
                <div class="detail-value">${current.pressure_mb} mb</div>
            </div>
        </div>

        <div class="card">
            <h2 class="section-title">3-Day Forecast</h2>
            <div class="forecast-grid">${forecastHTML}</div>
        </div>

        <div class="card">
            <h2 class="section-title">Air Quality</h2>
            <div class="air-quality-grid">
                <div class="air-quality-item"><div class="air-quality-label">PM2.5</div><div class="air-quality-value">${current.air_quality.pm2_5.toFixed(1)}</div></div>
                <div class="air-quality-item"><div class="air-quality-label">PM10</div><div class="air-quality-value">${current.air_quality.pm10.toFixed(1)}</div></div>
                <div class="air-quality-item"><div class="air-quality-label">CO</div><div class="air-quality-value">${current.air_quality.co.toFixed(1)}</div></div>
                <div class="air-quality-item"><div class="air-quality-label">NO2</div><div class="air-quality-value">${current.air_quality.no2.toFixed(1)}</div></div>
                <div class="air-quality-item"><div class="air-quality-label">O3</div><div class="air-quality-value">${current.air_quality.o3.toFixed(1)}</div></div>
                <div class="air-quality-item"><div class="air-quality-label">SO2</div><div class="air-quality-value">${current.air_quality.so2.toFixed(1)}</div></div>
            </div>
        </div>
    `;

    document.getElementById('content').innerHTML = html;
}

function searchCity() {
    const input = document.getElementById('cityInput');
    const city = input.value.trim();
    if (city) {
        currentCity = city;
        fetchWeather(city);
    }
}

document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') searchCity();
});

fetchWeather(currentCity);
