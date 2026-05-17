const axios = require('axios');
const logger = require('../utils/logger');

class WeatherService {
  constructor() {
    this.apiKey = process.env.WEATHER_API_KEY;
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }

  /**
   * Get current weather for a location
   */
  async getCurrentWeather(city, state) {
    try {
      const location = `${city},${state},IN`;
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: location,
          appid: this.apiKey,
          units: 'metric',
          lang: 'en'
        }
      });

      const data = response.data;
      
      return {
        success: true,
        data: {
          temperature: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          humidity: data.main.humidity,
          pressure: data.main.pressure,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          windSpeed: data.wind.speed,
          cloudiness: data.clouds.all,
          sunrise: new Date(data.sys.sunrise * 1000),
          sunset: new Date(data.sys.sunset * 1000),
          location: data.name
        }
      };

    } catch (error) {
      logger.error(`Weather API error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to fetch weather data'
      };
    }
  }

  /**
   * Get 7-day weather forecast
   */
  async getForecast(city, state) {
    try {
      const location = `${city},${state},IN`;
      
      // First get coordinates
      const geoResponse = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: location,
          appid: this.apiKey
        }
      });

      const { lat, lon } = geoResponse.data.coord;

      // Get forecast
      const forecastResponse = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          lat,
          lon,
          appid: this.apiKey,
          units: 'metric',
          lang: 'en'
        }
      });

      // Process forecast data (group by day)
      const dailyForecasts = this.processForecastData(forecastResponse.data.list);

      return {
        success: true,
        data: dailyForecasts
      };

    } catch (error) {
      logger.error(`Forecast API error: ${error.message}`);
      return {
        success: false,
        message: 'Unable to fetch forecast data'
      };
    }
  }

  /**
   * Process forecast data into daily summaries
   */
  processForecastData(forecastList) {
    const dailyData = {};

    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString('en-IN');
      
      if (!dailyData[date]) {
        dailyData[date] = {
          date,
          temps: [],
          humidity: [],
          descriptions: [],
          icons: [],
          rain: 0
        };
      }

      dailyData[date].temps.push(item.main.temp);
      dailyData[date].humidity.push(item.main.humidity);
      dailyData[date].descriptions.push(item.weather[0].description);
      dailyData[date].icons.push(item.weather[0].icon);
      
      if (item.rain && item.rain['3h']) {
        dailyData[date].rain += item.rain['3h'];
      }
    });

    // Convert to array and calculate averages
    return Object.values(dailyData).slice(0, 7).map(day => ({
      date: day.date,
      tempMin: Math.round(Math.min(...day.temps)),
      tempMax: Math.round(Math.max(...day.temps)),
      tempAvg: Math.round(day.temps.reduce((a, b) => a + b) / day.temps.length),
      humidity: Math.round(day.humidity.reduce((a, b) => a + b) / day.humidity.length),
      description: this.getMostCommonDescription(day.descriptions),
      icon: this.getMostCommonIcon(day.icons),
      rainfall: Math.round(day.rain * 10) / 10
    }));
  }

  /**
   * Get most common weather description
   */
  getMostCommonDescription(descriptions) {
    const counts = {};
    descriptions.forEach(desc => {
      counts[desc] = (counts[desc] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  }

  /**
   * Get most common weather icon
   */
  getMostCommonIcon(icons) {
    const counts = {};
    icons.forEach(icon => {
      counts[icon] = (counts[icon] || 0) + 1;
    });
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  }

  /**
   * Get weather alerts for farmers
   */
  async getWeatherAlerts(city, state) {
    try {
      const weather = await this.getCurrentWeather(city, state);
      
      if (!weather.success) {
        return { success: false, alerts: [] };
      }

      const alerts = [];
      const { temperature, humidity, windSpeed, description } = weather.data;

      // High temperature alert
      if (temperature > 40) {
        alerts.push({
          type: 'warning',
          title: 'High Temperature Alert',
          message: 'Extreme heat conditions. Ensure adequate irrigation and protect crops from heat stress.',
          icon: '🌡️'
        });
      }

      // Low temperature alert
      if (temperature < 10) {
        alerts.push({
          type: 'warning',
          title: 'Cold Weather Alert',
          message: 'Low temperature may affect crops. Consider protective measures for sensitive plants.',
          icon: '❄️'
        });
      }

      // High humidity alert
      if (humidity > 85) {
        alerts.push({
          type: 'info',
          title: 'High Humidity',
          message: 'High humidity may increase risk of fungal diseases. Monitor crops closely.',
          icon: '💧'
        });
      }

      // Rain alert
      if (description.includes('rain') || description.includes('drizzle')) {
        alerts.push({
          type: 'info',
          title: 'Rainfall Expected',
          message: 'Rain forecasted. Delay pesticide/fertilizer application if planned.',
          icon: '🌧️'
        });
      }

      // Strong wind alert
      if (windSpeed > 15) {
        alerts.push({
          type: 'warning',
          title: 'Strong Winds',
          message: 'High wind speeds may damage crops. Secure loose structures and equipment.',
          icon: '💨'
        });
      }

      return {
        success: true,
        alerts
      };

    } catch (error) {
      logger.error(`Weather alerts error: ${error.message}`);
      return { success: false, alerts: [] };
    }
  }

  /**
   * Get crop-specific weather advice
   */
  getCropAdvice(cropType, weather) {
    const advice = {
      'Rice': {
        hot: 'Maintain water levels. Rice needs consistent moisture in high heat.',
        cold: 'Protect seedlings from cold. Consider delayed transplanting.',
        rain: 'Good for rice cultivation. Ensure proper drainage to prevent waterlogging.'
      },
      'Wheat': {
        hot: 'Irrigate during grain filling stage. Heat can reduce yield.',
        cold: 'Wheat tolerates cold well. Good for growth.',
        rain: 'Excessive rain during harvest can damage crop. Plan accordingly.'
      },
      'Cotton': {
        hot: 'Cotton thrives in heat. Ensure adequate irrigation.',
        cold: 'Protect young plants from frost. Cotton is sensitive to cold.',
        rain: 'Moderate rain is beneficial. Excess can cause boll rot.'
      },
      'Sugarcane': {
        hot: 'Increase irrigation frequency. Sugarcane needs water in heat.',
        cold: 'Frost can damage crop. Consider protective measures.',
        rain: 'Good for growth. Ensure proper drainage.'
      }
    };

    const cropAdvice = advice[cropType] || advice['Rice'];
    
    if (weather.temperature > 35) return cropAdvice.hot;
    if (weather.temperature < 15) return cropAdvice.cold;
    if (weather.description.includes('rain')) return cropAdvice.rain;
    
    return 'Weather conditions are favorable for farming activities.';
  }
}

module.exports = new WeatherService();

// Made with Bob
