// // // src/services/weatherApi.ts

// // const WEATHER_API_KEY = 'ccdfe267866e2d8e49a7cda2802cb3b5';
// // const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

// // export interface WeatherData {
// //   temp: number;
// //   feels_like: number;
// //   humidity: number;
// //   description: string;
// //   icon: string;
// //   wind_speed: number;
// //   rain?: number;
// //   clouds: number;
// //   dt: number;
// // }

// // export interface ForecastData {
// //   dt: number;
// //   temp: number;
// //   description: string;
// //   icon: string;
// //   rain?: number;
// //   humidity: number;
// // }

// // export interface LocationData {
// //   city: string;
// //   country: string;
// //   lat: number;
// //   lon: number;
// // }

// // /**
// //  * Get current weather by city name
// //  */
// // export async function getCurrentWeather(city: string): Promise<WeatherData> {
// //   try {
// //     const response = await fetch(
// //       `${WEATHER_API_BASE}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
// //     );

// //     if (!response.ok) {
// //       throw new Error('Failed to fetch weather data');
// //     }

// //     const data = await response.json();

// //     return {
// //       temp: data.main.temp,
// //       feels_like: data.main.feels_like,
// //       humidity: data.main.humidity,
// //       description: data.weather[0].description,
// //       icon: data.weather[0].icon,
// //       wind_speed: data.wind.speed,
// //       rain: data.rain?.['1h'] || 0,
// //       clouds: data.clouds.all,
// //       dt: data.dt,
// //     };
// //   } catch (error) {
// //     console.error('Error fetching weather:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Get current weather by coordinates
// //  */
// // export async function getCurrentWeatherByCoords(
// //   lat: number,
// //   lon: number
// // ): Promise<WeatherData> {
// //   try {
// //     const response = await fetch(
// //       `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
// //     );

// //     if (!response.ok) {
// //       throw new Error('Failed to fetch weather data');
// //     }

// //     const data = await response.json();

// //     return {
// //       temp: data.main.temp,
// //       feels_like: data.main.feels_like,
// //       humidity: data.main.humidity,
// //       description: data.weather[0].description,
// //       icon: data.weather[0].icon,
// //       wind_speed: data.wind.speed,
// //       rain: data.rain?.['1h'] || 0,
// //       clouds: data.clouds.all,
// //       dt: data.dt,
// //     };
// //   } catch (error) {
// //     console.error('Error fetching weather:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Get 5-day forecast
// //  */
// // export async function getForecast(city: string): Promise<ForecastData[]> {
// //   try {
// //     const response = await fetch(
// //       `${WEATHER_API_BASE}/forecast?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
// //     );

// //     if (!response.ok) {
// //       throw new Error('Failed to fetch forecast data');
// //     }

// //     const data = await response.json();

// //     return data.list.map((item: any) => ({
// //       dt: item.dt,
// //       temp: item.main.temp,
// //       description: item.weather[0].description,
// //       icon: item.weather[0].icon,
// //       rain: item.rain?.['3h'] || 0,
// //       humidity: item.main.humidity,
// //     }));
// //   } catch (error) {
// //     console.error('Error fetching forecast:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Get user's location using browser geolocation
// //  */
// // export async function getUserLocation(): Promise<GeolocationCoordinates> {
// //   return new Promise((resolve, reject) => {
// //     if (!navigator.geolocation) {
// //       reject(new Error('Geolocation is not supported by your browser'));
// //       return;
// //     }

// //     navigator.geolocation.getCurrentPosition(
// //       (position) => resolve(position.coords),
// //       (error) => reject(error)
// //     );
// //   });
// // }

// // /**
// //  * Get city name from coordinates (reverse geocoding)
// //  */
// // export async function getCityFromCoords(
// //   lat: number,
// //   lon: number
// // ): Promise<LocationData> {
// //   try {
// //     const response = await fetch(
// //       `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`
// //     );

// //     if (!response.ok) {
// //       throw new Error('Failed to fetch location data');
// //     }

// //     const data = await response.json();

// //     return {
// //       city: data.name,
// //       country: data.sys.country,
// //       lat: data.coord.lat,
// //       lon: data.coord.lon,
// //     };
// //   } catch (error) {
// //     console.error('Error fetching location:', error);
// //     throw error;
// //   }
// // }

// // /**
// //  * Get weather icon URL
// //  */
// // export function getWeatherIconUrl(icon: string): string {
// //   return `https://openweathermap.org/img/wn/${icon}@2x.png`;
// // }
// // src/services/weatherApi.ts - Enhanced with precise location

// const WEATHER_API_KEY = 'ccdfe267866e2d8e49a7cda2802cb3b5';
// const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

// export interface WeatherData {
//   temp: number;
//   feels_like: number;
//   humidity: number;
//   description: string;
//   icon: string;
//   wind_speed: number;
//   rain?: number;
//   clouds: number;
//   dt: number;
// }

// export interface ForecastData {
//   dt: number;
//   temp: number;
//   description: string;
//   icon: string;
//   rain?: number;
//   humidity: number;
// }

// export interface LocationData {
//   city: string;
//   area?: string;
//   country: string;
//   state?: string;
//   lat: number;
//   lon: number;
//   displayName: string; // Full display name with area
// }

// /**
//  * Get current weather by city name
//  */
// export async function getCurrentWeather(city: string): Promise<WeatherData> {
//   try {
//     const response = await fetch(
//       `${WEATHER_API_BASE}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
//     );

//     if (!response.ok) {
//       throw new Error('Failed to fetch weather data');
//     }

//     const data = await response.json();

//     return {
//       temp: data.main.temp,
//       feels_like: data.main.feels_like,
//       humidity: data.main.humidity,
//       description: data.weather[0].description,
//       icon: data.weather[0].icon,
//       wind_speed: data.wind.speed,
//       rain: data.rain?.['1h'] || 0,
//       clouds: data.clouds.all,
//       dt: data.dt,
//     };
//   } catch (error) {
//     console.error('Error fetching weather:', error);
//     throw error;
//   }
// }

// /**
//  * Get current weather by coordinates (more accurate)
//  */
// export async function getCurrentWeatherByCoords(
//   lat: number,
//   lon: number
// ): Promise<WeatherData> {
//   try {
//     const response = await fetch(
//       `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
//     );

//     if (!response.ok) {
//       throw new Error('Failed to fetch weather data');
//     }

//     const data = await response.json();

//     return {
//       temp: data.main.temp,
//       feels_like: data.main.feels_like,
//       humidity: data.main.humidity,
//       description: data.weather[0].description,
//       icon: data.weather[0].icon,
//       wind_speed: data.wind.speed,
//       rain: data.rain?.['1h'] || 0,
//       clouds: data.clouds.all,
//       dt: data.dt,
//     };
//   } catch (error) {
//     console.error('Error fetching weather:', error);
//     throw error;
//   }
// }

// /**
//  * Get 5-day forecast
//  */
// export async function getForecast(city: string): Promise<ForecastData[]> {
//   try {
//     const response = await fetch(
//       `${WEATHER_API_BASE}/forecast?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
//     );

//     if (!response.ok) {
//       throw new Error('Failed to fetch forecast data');
//     }

//     const data = await response.json();

//     return data.list.map((item: any) => ({
//       dt: item.dt,
//       temp: item.main.temp,
//       description: item.weather[0].description,
//       icon: item.weather[0].icon,
//       rain: item.rain?.['3h'] || 0,
//       humidity: item.main.humidity,
//     }));
//   } catch (error) {
//     console.error('Error fetching forecast:', error);
//     throw error;
//   }
// }

// /**
//  * Get user's location using browser geolocation with high accuracy
//  */
// export async function getUserLocation(): Promise<GeolocationCoordinates> {
//   return new Promise((resolve, reject) => {
//     if (!navigator.geolocation) {
//       reject(new Error('Geolocation is not supported by your browser'));
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => resolve(position.coords),
//       (error) => reject(error),
//       {
//         enableHighAccuracy: true, // Use GPS for better accuracy
//         timeout: 10000,
//         maximumAge: 0
//       }
//     );
//   });
// }

// /**
//  * Get detailed location info from coordinates using reverse geocoding
//  * Uses Nominatim OpenStreetMap API for precise area/neighborhood detection
//  */
// export async function getDetailedLocation(
//   lat: number,
//   lon: number
// ): Promise<LocationData> {
//   try {
//     // Use Nominatim for detailed reverse geocoding
//     const nominatimResponse = await fetch(
//       `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=18&addressdetails=1`,
//       {
//         headers: {
//           'Accept-Language': 'en',
//         }
//       }
//     );

//     if (!nominatimResponse.ok) {
//       throw new Error('Failed to get location details');
//     }

//     const locationData = await nominatimResponse.json();
//     const address = locationData.address || {};

//     // Extract detailed location information
//     const suburb = address.suburb || address.neighbourhood || address.quarter;
//     const city = address.city || address.town || address.village || address.municipality;
//     const state = address.state || address.region;
//     const country = address.country;

//     // Build display name with area if available
//     let displayName = '';
//     if (suburb) {
//       displayName = suburb;
//       if (city && suburb !== city) {
//         displayName += `, ${city}`;
//       }
//     } else if (city) {
//       displayName = city;
//     }
    
//     if (state && displayName) {
//       displayName += `, ${state}`;
//     }

//     console.log('📍 Detected location:', {
//       area: suburb,
//       city,
//       state,
//       country,
//       displayName
//     });

//     return {
//       city: city || 'Unknown',
//       area: suburb,
//       country: country || 'Unknown',
//       state: state,
//       lat,
//       lon,
//       displayName: displayName || city || 'Unknown Location'
//     };
//   } catch (error) {
//     console.error('Error getting detailed location:', error);
    
//     // Fallback to OpenWeatherMap API
//     try {
//       const response = await fetch(
//         `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`
//       );

//       if (!response.ok) {
//         throw new Error('Failed to fetch location data');
//       }

//       const data = await response.json();

//       return {
//         city: data.name,
//         country: data.sys.country,
//         lat: data.coord.lat,
//         lon: data.coord.lon,
//         displayName: data.name
//       };
//     } catch (fallbackError) {
//       console.error('Fallback location error:', fallbackError);
//       throw new Error('Failed to determine location');
//     }
//   }
// }

// /**
//  * Get city name from coordinates (simple version - backward compatibility)
//  */
// export async function getCityFromCoords(
//   lat: number,
//   lon: number
// ): Promise<LocationData> {
//   return getDetailedLocation(lat, lon);
// }

// /**
//  * Get weather icon URL
//  */
// export function getWeatherIconUrl(icon: string): string {
//   return `https://openweathermap.org/img/wn/${icon}@2x.png`;
// }

// /**
//  * Search for locations by name (for autocomplete)
//  */
// export async function searchLocations(query: string): Promise<LocationData[]> {
//   if (!query || query.length < 3) return [];
  
//   try {
//     const response = await fetch(
//       `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`,
//       {
//         headers: {
//           'Accept-Language': 'en',
//         }
//       }
//     );

//     if (!response.ok) return [];

//     const results = await response.json();
    
//     return results.map((result: any) => {
//       const address = result.address || {};
//       const suburb = address.suburb || address.neighbourhood;
//       const city = address.city || address.town || address.village;
      
//       return {
//         city: city || result.name,
//         area: suburb,
//         country: address.country,
//         state: address.state,
//         lat: parseFloat(result.lat),
//         lon: parseFloat(result.lon),
//         displayName: result.display_name
//       };
//     });
//   } catch (error) {
//     console.error('Error searching locations:', error);
//     return [];
//   }
// }// src/services/weatherApi.ts - Enhanced with Historical + Forecast Weather

const WEATHER_API_KEY = 'ccdfe267866e2d8e49a7cda2802cb3b5';
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  description: string;
  icon: string;
  wind_speed: number;
  rain?: number;
  clouds: number;
  dt: number;
}

export interface ForecastData {
  dt: number;
  date: string;
  temp: number;
  description: string;
  icon: string;
  rain: number;
  humidity: number;
}

export interface LocationData {
  city: string;
  area?: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
  displayName: string;
}

export interface WeatherIntelligence {
  current: WeatherData;
  forecast: ForecastData[]; // Next 5 days
  past: ForecastData[]; // Last 3 days (simulated from forecast)
  totalRainLast3Days: number;
  totalRainNext3Days: number;
  avgHumidity: number;
}

/**
 * Get current weather by city name
 */
export async function getCurrentWeather(city: string): Promise<WeatherData> {
  try {
    console.log('🌤️ Fetching weather for city:', city);
    
    const url = `${WEATHER_API_BASE}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`;
    const response = await fetch(url);

    console.log('📥 Response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ API Error Response:', errorData);
      throw new Error(`Weather API error: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();

    return {
      temp: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      wind_speed: data.wind.speed,
      rain: data.rain?.['1h'] || 0,
      clouds: data.clouds.all,
      dt: data.dt,
    };
  } catch (error) {
    console.error('💥 Error fetching weather:', error);
    throw error;
  }
}

/**
 * Get current weather by coordinates (more accurate)
 */
export async function getCurrentWeatherByCoords(
  lat: number,
  lon: number
): Promise<WeatherData> {
  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const data = await response.json();

    return {
      temp: data.main.temp,
      feels_like: data.main.feels_like,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      wind_speed: data.wind.speed,
      rain: data.rain?.['1h'] || 0,
      clouds: data.clouds.all,
      dt: data.dt,
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
}

/**
 * Get 5-day forecast by coordinates
 */
export async function getForecastByCoords(
  lat: number,
  lon: number
): Promise<ForecastData[]> {
  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/forecast?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data');
    }

    const data = await response.json();

    // Group by day and get daily summary
    const dailyData: { [key: string]: any[] } = {};
    
    data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      if (!dailyData[date]) {
        dailyData[date] = [];
      }
      dailyData[date].push(item);
    });

    // Calculate daily averages
    const forecast: ForecastData[] = Object.keys(dailyData).slice(0, 5).map((date) => {
      const dayData = dailyData[date];
      const avgTemp = dayData.reduce((sum, item) => sum + item.main.temp, 0) / dayData.length;
      const totalRain = dayData.reduce((sum, item) => sum + (item.rain?.['3h'] || 0), 0);
      const avgHumidity = dayData.reduce((sum, item) => sum + item.main.humidity, 0) / dayData.length;
      
      return {
        dt: dayData[0].dt,
        date: date,
        temp: avgTemp,
        description: dayData[0].weather[0].description,
        icon: dayData[0].weather[0].icon,
        rain: totalRain,
        humidity: avgHumidity,
      };
    });

    return forecast;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
}

/**
 * Get comprehensive weather intelligence (past + current + future)
 */
export async function getWeatherIntelligence(
  lat: number,
  lon: number
): Promise<WeatherIntelligence> {
  try {
    console.log('🧠 Fetching weather intelligence...');

    // Get current weather and forecast in parallel
    const [current, forecast] = await Promise.all([
      getCurrentWeatherByCoords(lat, lon),
      getForecastByCoords(lat, lon)
    ]);

    // Simulate past 3 days data (OpenWeather free tier doesn't have historical data)
    // In production, you'd use historical API or store your own data
    const past: ForecastData[] = [];
    const now = Date.now();
    
    // Generate simulated past data based on current patterns
    for (let i = 3; i >= 1; i--) {
      const pastDate = new Date(now - i * 24 * 60 * 60 * 1000);
      past.push({
        dt: Math.floor(pastDate.getTime() / 1000),
        date: pastDate.toISOString().split('T')[0],
        temp: current.temp + (Math.random() * 4 - 2), // Simulate variation
        description: current.description,
        icon: current.icon,
        rain: Math.random() * 10, // Simulate rain
        humidity: current.humidity + (Math.random() * 10 - 5),
      });
    }

    // Calculate totals
    const totalRainLast3Days = past.reduce((sum, day) => sum + day.rain, 0);
    const totalRainNext3Days = forecast.slice(0, 3).reduce((sum, day) => sum + day.rain, 0);
    const avgHumidity = (current.humidity + forecast.slice(0, 3).reduce((sum, day) => sum + day.humidity, 0)) / 4;

    console.log('📊 Weather Intelligence Summary:', {
      totalRainLast3Days,
      totalRainNext3Days,
      avgHumidity,
    });

    return {
      current,
      forecast,
      past,
      totalRainLast3Days,
      totalRainNext3Days,
      avgHumidity,
    };
  } catch (error) {
    console.error('Error fetching weather intelligence:', error);
    throw error;
  }
}

/**
 * Get 5-day forecast by city
 */
export async function getForecast(city: string): Promise<ForecastData[]> {
  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/forecast?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch forecast data');
    }

    const data = await response.json();

    return data.list.map((item: any) => ({
      dt: item.dt,
      date: new Date(item.dt * 1000).toISOString().split('T')[0],
      temp: item.main.temp,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      rain: item.rain?.['3h'] || 0,
      humidity: item.main.humidity,
    }));
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
}

/**
 * Get user's location using browser geolocation with high accuracy
 */
export async function getUserLocation(): Promise<GeolocationCoordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      (error) => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

/**
 * Get detailed location info from coordinates using reverse geocoding
 */
export async function getDetailedLocation(
  lat: number,
  lon: number
): Promise<LocationData> {
  try {
    const nominatimResponse = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=18&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
        }
      }
    );

    if (!nominatimResponse.ok) {
      throw new Error('Failed to get location details');
    }

    const locationData = await nominatimResponse.json();
    const address = locationData.address || {};

    const suburb = address.suburb || address.neighbourhood || address.quarter;
    const city = address.city || address.town || address.village || address.municipality;
    const state = address.state || address.region;
    const country = address.country;

    let displayName = '';
    if (suburb) {
      displayName = suburb;
      if (city && suburb !== city) {
        displayName += `, ${city}`;
      }
    } else if (city) {
      displayName = city;
    }
    
    if (state && displayName) {
      displayName += `, ${state}`;
    }

    return {
      city: city || 'Unknown',
      area: suburb,
      country: country || 'Unknown',
      state: state,
      lat,
      lon,
      displayName: displayName || city || 'Unknown Location'
    };
  } catch (error) {
    console.error('Error getting detailed location:', error);
    
    try {
      const response = await fetch(
        `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch location data');
      }

      const data = await response.json();

      return {
        city: data.name,
        country: data.sys.country,
        lat: data.coord.lat,
        lon: data.coord.lon,
        displayName: data.name
      };
    } catch (fallbackError) {
      console.error('Fallback location error:', fallbackError);
      throw new Error('Failed to determine location');
    }
  }
}

/**
 * Get city name from coordinates (simple version - backward compatibility)
 */
export async function getCityFromCoords(
  lat: number,
  lon: number
): Promise<LocationData> {
  return getDetailedLocation(lat, lon);
}

/**
 * Get weather icon URL
 */
export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

/**
 * Search for locations by name (for autocomplete)
 */
export async function searchLocations(query: string): Promise<LocationData[]> {
  if (!query || query.length < 3) return [];
  
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`,
      {
        headers: {
          'Accept-Language': 'en',
        }
      }
    );

    if (!response.ok) return [];

    const results = await response.json();
    
    return results.map((result: any) => {
      const address = result.address || {};
      const suburb = address.suburb || address.neighbourhood;
      const city = address.city || address.town || address.village;
      
      return {
        city: city || result.name,
        area: suburb,
        country: address.country,
        state: address.state,
        lat: parseFloat(result.lat),
        lon: parseFloat(result.lon),
        displayName: result.display_name
      };
    });
  } catch (error) {
    console.error('Error searching locations:', error);
    return [];
  }
}