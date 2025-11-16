// // src/utils/cropRecommendations.ts

// import { WeatherData } from '@/services/weatherApi';

// export interface CropData {
//   id: string;
//   name: string;
//   icon: string;
//   category: 'vegetable' | 'fruit' | 'grain' | 'herb';
//   waterNeed: 'low' | 'medium' | 'high';
//   optimalTemp: { min: number; max: number };
//   optimalHumidity: { min: number; max: number };
// }

// export const AVAILABLE_CROPS: CropData[] = [
//   {
//     id: 'tomato',
//     name: 'Tomato',
//     icon: '🍅',
//     category: 'vegetable',
//     waterNeed: 'medium',
//     optimalTemp: { min: 18, max: 27 },
//     optimalHumidity: { min: 60, max: 85 },
//   },
//   {
//     id: 'rice',
//     name: 'Rice',
//     icon: '🌾',
//     category: 'grain',
//     waterNeed: 'high',
//     optimalTemp: { min: 20, max: 35 },
//     optimalHumidity: { min: 70, max: 90 },
//   },
//   {
//     id: 'wheat',
//     name: 'Wheat',
//     icon: '🌾',
//     category: 'grain',
//     waterNeed: 'medium',
//     optimalTemp: { min: 12, max: 25 },
//     optimalHumidity: { min: 50, max: 70 },
//   },
//   {
//     id: 'potato',
//     name: 'Potato',
//     icon: '🥔',
//     category: 'vegetable',
//     waterNeed: 'medium',
//     optimalTemp: { min: 15, max: 20 },
//     optimalHumidity: { min: 60, max: 80 },
//   },
//   {
//     id: 'maize',
//     name: 'Maize (Corn)',
//     icon: '🌽',
//     category: 'grain',
//     waterNeed: 'medium',
//     optimalTemp: { min: 18, max: 32 },
//     optimalHumidity: { min: 55, max: 75 },
//   },
//   {
//     id: 'chili',
//     name: 'Chili Pepper',
//     icon: '🌶️',
//     category: 'vegetable',
//     waterNeed: 'low',
//     optimalTemp: { min: 20, max: 30 },
//     optimalHumidity: { min: 50, max: 70 },
//   },
//   {
//     id: 'banana',
//     name: 'Banana',
//     icon: '🍌',
//     category: 'fruit',
//     waterNeed: 'high',
//     optimalTemp: { min: 20, max: 35 },
//     optimalHumidity: { min: 75, max: 95 },
//   },
//   {
//     id: 'cotton',
//     name: 'Cotton',
//     icon: '☁️',
//     category: 'grain',
//     waterNeed: 'medium',
//     optimalTemp: { min: 21, max: 37 },
//     optimalHumidity: { min: 50, max: 80 },
//   },
//   {
//     id: 'apple',
//     name: 'Apple',
//     icon: '🍎',
//     category: 'fruit',
//     waterNeed: 'medium',
//     optimalTemp: { min: 13, max: 21 },
//     optimalHumidity: { min: 60, max: 75 },
//   },
//   {
//     id: 'grapes',
//     name: 'Grapes',
//     icon: '🍇',
//     category: 'fruit',
//     waterNeed: 'low',
//     optimalTemp: { min: 15, max: 30 },
//     optimalHumidity: { min: 50, max: 70 },
//   },
//   {
//     id: 'onion',
//     name: 'Onion',
//     icon: '🧅',
//     category: 'vegetable',
//     waterNeed: 'medium',
//     optimalTemp: { min: 13, max: 24 },
//     optimalHumidity: { min: 60, max: 70 },
//   },
//   {
//     id: 'carrot',
//     name: 'Carrot',
//     icon: '🥕',
//     category: 'vegetable',
//     waterNeed: 'medium',
//     optimalTemp: { min: 16, max: 21 },
//     optimalHumidity: { min: 65, max: 75 },
//   },
// ];

// export interface CropRecommendation {
//   crop: CropData;
//   shouldWater: boolean;
//   wateringTime?: 'morning' | 'evening' | 'none';
//   warnings: string[];
//   suggestions: string[];
//   status: 'optimal' | 'warning' | 'alert';
// }

// /**
//  * Generate recommendations for a crop based on weather
//  */
// export function getCropRecommendation(
//   crop: CropData,
//   weather: WeatherData
// ): CropRecommendation {
//   const recommendations: CropRecommendation = {
//     crop,
//     shouldWater: false,
//     warnings: [],
//     suggestions: [],
//     status: 'optimal',
//   };

//   // Temperature analysis
//   if (weather.temp < crop.optimalTemp.min) {
//     recommendations.warnings.push(
//       `Temperature (${weather.temp.toFixed(1)}°C) is below optimal range`
//     );
//     recommendations.status = 'warning';
//     recommendations.suggestions.push('Consider using row covers or mulch to protect plants');
//   } else if (weather.temp > crop.optimalTemp.max) {
//     recommendations.warnings.push(
//       `Temperature (${weather.temp.toFixed(1)}°C) is above optimal range`
//     );
//     recommendations.status = 'warning';
//     recommendations.suggestions.push('Provide shade during peak hours');
//     recommendations.suggestions.push('Increase watering frequency');
//   }

//   // Humidity analysis
//   if (weather.humidity < crop.optimalHumidity.min) {
//     recommendations.warnings.push(`Low humidity (${weather.humidity}%)`);
//     recommendations.suggestions.push('Consider misting or increasing irrigation');
//   } else if (weather.humidity > crop.optimalHumidity.max) {
//     recommendations.warnings.push(`High humidity (${weather.humidity}%)`);
//     recommendations.suggestions.push('Ensure good air circulation to prevent fungal diseases');
//   }

//   // Rain analysis
//   const hasRain = weather.rain && weather.rain > 0;

//   // Watering decision logic
//   if (hasRain && weather.rain! > 2) {
//     recommendations.shouldWater = false;
//     recommendations.wateringTime = 'none';
//     recommendations.suggestions.push(`Don't water ${crop.name} today - sufficient rainfall expected`);
//   } else if (weather.temp > 30) {
//     recommendations.shouldWater = true;
//     recommendations.wateringTime = 'morning';
//     recommendations.suggestions.push(`Water ${crop.name} early morning to avoid heat stress`);
//   } else if (weather.humidity < 50) {
//     recommendations.shouldWater = true;
//     recommendations.wateringTime = 'evening';
//     recommendations.suggestions.push(`Water ${crop.name} in the evening due to low humidity`);
//   } else {
//     // Normal conditions - check water need
//     if (crop.waterNeed === 'high') {
//       recommendations.shouldWater = true;
//       recommendations.wateringTime = 'morning';
//       recommendations.suggestions.push(`Water ${crop.name} in the morning - high water requirement`);
//     } else if (crop.waterNeed === 'medium' && weather.humidity < 60) {
//       recommendations.shouldWater = true;
//       recommendations.wateringTime = 'evening';
//       recommendations.suggestions.push(`Water ${crop.name} in the evening`);
//     } else {
//       recommendations.shouldWater = false;
//       recommendations.wateringTime = 'none';
//       recommendations.suggestions.push(`${crop.name} doesn't need watering today`);
//     }
//   }

//   // Wind warnings
//   if (weather.wind_speed > 15) {
//     recommendations.warnings.push('High wind conditions - check for plant damage');
//     recommendations.status = 'alert';
//   }

//   // Cloud cover
//   if (weather.clouds > 80) {
//     recommendations.suggestions.push('Overcast conditions - plants may need less water');
//   }

//   return recommendations;
// }

// /**
//  * Get batch recommendations for multiple crops
//  */
// export function getBatchRecommendations(
//   crops: CropData[],
//   weather: WeatherData
// ): CropRecommendation[] {
//   return crops.map((crop) => getCropRecommendation(crop, weather));
// }
// src/utils/cropRecommendations.ts - Enhanced with Weather Intelligence

import { WeatherData } from '@/services/weatherApi';

export interface CropData {
  id: string;
  name: string;
  icon: string;
  category: 'vegetable' | 'fruit' | 'grain' | 'herb';
  waterNeed: 'low' | 'medium' | 'high';
  optimalTemp: { min: number; max: number };
  optimalHumidity: { min: number; max: number };
}

export const AVAILABLE_CROPS: CropData[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    icon: '🍅',
    category: 'vegetable',
    waterNeed: 'medium',
    optimalTemp: { min: 18, max: 27 },
    optimalHumidity: { min: 60, max: 85 },
  },
  {
    id: 'rice',
    name: 'Rice',
    icon: '🌾',
    category: 'grain',
    waterNeed: 'high',
    optimalTemp: { min: 20, max: 35 },
    optimalHumidity: { min: 70, max: 90 },
  },
  {
    id: 'wheat',
    name: 'Wheat',
    icon: '🌾',
    category: 'grain',
    waterNeed: 'medium',
    optimalTemp: { min: 12, max: 25 },
    optimalHumidity: { min: 50, max: 70 },
  },
  {
    id: 'potato',
    name: 'Potato',
    icon: '🥔',
    category: 'vegetable',
    waterNeed: 'medium',
    optimalTemp: { min: 15, max: 20 },
    optimalHumidity: { min: 60, max: 80 },
  },
  {
    id: 'maize',
    name: 'Maize (Corn)',
    icon: '🌽',
    category: 'grain',
    waterNeed: 'medium',
    optimalTemp: { min: 18, max: 32 },
    optimalHumidity: { min: 55, max: 75 },
  },
  {
    id: 'chili',
    name: 'Chili Pepper',
    icon: '🌶️',
    category: 'vegetable',
    waterNeed: 'low',
    optimalTemp: { min: 20, max: 30 },
    optimalHumidity: { min: 50, max: 70 },
  },
  {
    id: 'banana',
    name: 'Banana',
    icon: '🍌',
    category: 'fruit',
    waterNeed: 'high',
    optimalTemp: { min: 20, max: 35 },
    optimalHumidity: { min: 75, max: 95 },
  },
  {
    id: 'cotton',
    name: 'Cotton',
    icon: '☁️',
    category: 'grain',
    waterNeed: 'medium',
    optimalTemp: { min: 21, max: 37 },
    optimalHumidity: { min: 50, max: 80 },
  },
  {
    id: 'apple',
    name: 'Apple',
    icon: '🍎',
    category: 'fruit',
    waterNeed: 'medium',
    optimalTemp: { min: 13, max: 21 },
    optimalHumidity: { min: 60, max: 75 },
  },
  {
    id: 'grapes',
    name: 'Grapes',
    icon: '🍇',
    category: 'fruit',
    waterNeed: 'low',
    optimalTemp: { min: 15, max: 30 },
    optimalHumidity: { min: 50, max: 70 },
  },
  {
    id: 'onion',
    name: 'Onion',
    icon: '🧅',
    category: 'vegetable',
    waterNeed: 'medium',
    optimalTemp: { min: 13, max: 24 },
    optimalHumidity: { min: 60, max: 70 },
  },
  {
    id: 'carrot',
    name: 'Carrot',
    icon: '🥕',
    category: 'vegetable',
    waterNeed: 'medium',
    optimalTemp: { min: 16, max: 21 },
    optimalHumidity: { min: 65, max: 75 },
  },
];

export interface CropRecommendation {
  crop: CropData;
  shouldWater: boolean;
  wateringTime?: 'morning' | 'evening' | 'none';
  warnings: string[];
  suggestions: string[];
  status: 'optimal' | 'warning' | 'alert';
  wateringReason?: string; // WHY we recommend watering or not
}

/**
 * Generate smart crop recommendations with weather intelligence
 */
export function getCropRecommendation(
  crop: CropData,
  weather: WeatherData,
  rainLast3Days: number = 0,
  rainNext3Days: number = 0
): CropRecommendation {
  const recommendations: CropRecommendation = {
    crop,
    shouldWater: false,
    warnings: [],
    suggestions: [],
    status: 'optimal',
  };

  // Temperature analysis
  if (weather.temp < crop.optimalTemp.min) {
    recommendations.warnings.push(
      `Temperature (${weather.temp.toFixed(1)}°C) is below optimal range`
    );
    recommendations.status = 'warning';
    recommendations.suggestions.push('Consider using row covers or mulch to protect plants');
  } else if (weather.temp > crop.optimalTemp.max) {
    recommendations.warnings.push(
      `Temperature (${weather.temp.toFixed(1)}°C) is above optimal range`
    );
    recommendations.status = 'warning';
    recommendations.suggestions.push('Provide shade during peak hours');
  }

  // Humidity analysis
  if (weather.humidity < crop.optimalHumidity.min) {
    recommendations.warnings.push(`Low humidity (${weather.humidity}%)`);
    recommendations.suggestions.push('Consider misting or increasing irrigation');
  } else if (weather.humidity > crop.optimalHumidity.max) {
    recommendations.warnings.push(`High humidity (${weather.humidity}%)`);
    recommendations.suggestions.push('Ensure good air circulation to prevent fungal diseases');
  }

  // Wind warnings
  if (weather.wind_speed > 15) {
    recommendations.warnings.push('High wind conditions - check for plant damage');
    recommendations.status = 'alert';
  }

  // ==================== SMART WATERING LOGIC ====================
  
  const currentRain = weather.rain || 0;
  const totalRain = rainLast3Days + currentRain;
  
  console.log('💧 Watering Analysis:', {
    crop: crop.name,
    rainLast3Days,
    currentRain,
    rainNext3Days,
    totalRain,
    waterNeed: crop.waterNeed,
  });

  // Rule 1: Heavy rain in last 3 days - No watering needed
  if (rainLast3Days > 20) {
    recommendations.shouldWater = false;
    recommendations.wateringTime = 'none';
    recommendations.wateringReason = `Soil is saturated from ${rainLast3Days.toFixed(1)}mm rain in last 3 days`;
    recommendations.suggestions.push(recommendations.wateringReason);
    return recommendations;
  }

  // Rule 2: Heavy rain expected in next 2 days - Don't water
  if (rainNext3Days > 15) {
    recommendations.shouldWater = false;
    recommendations.wateringTime = 'none';
    recommendations.wateringReason = `${rainNext3Days.toFixed(1)}mm rain expected soon - skip watering`;
    recommendations.suggestions.push(recommendations.wateringReason);
    return recommendations;
  }

  // Rule 3: Currently raining heavily - No watering
  if (currentRain > 5) {
    recommendations.shouldWater = false;
    recommendations.wateringTime = 'none';
    recommendations.wateringReason = `Heavy rainfall (${currentRain.toFixed(1)}mm) today`;
    recommendations.suggestions.push(recommendations.wateringReason);
    return recommendations;
  }

  // Rule 4: Light rain in last 3 days (5-15mm) - Depends on crop water need
  if (rainLast3Days >= 5 && rainLast3Days <= 15) {
    if (crop.waterNeed === 'high') {
      recommendations.shouldWater = true;
      recommendations.wateringTime = 'morning';
      recommendations.wateringReason = `Light rain (${rainLast3Days.toFixed(1)}mm) not enough for high-water crops`;
      recommendations.suggestions.push(recommendations.wateringReason);
    } else {
      recommendations.shouldWater = false;
      recommendations.wateringTime = 'none';
      recommendations.wateringReason = `Recent rain (${rainLast3Days.toFixed(1)}mm) sufficient for ${crop.waterNeed}-water crops`;
      recommendations.suggestions.push(recommendations.wateringReason);
    }
    return recommendations;
  }

  // Rule 5: No significant rain in 3 days + no rain expected - Need to water
  if (rainLast3Days < 5 && rainNext3Days < 5) {
    recommendations.shouldWater = true;
    
    // Determine best watering time
    if (weather.temp > 30) {
      recommendations.wateringTime = 'morning';
      recommendations.wateringReason = 'No recent rain + high temperature - water early morning';
    } else if (weather.humidity < 50) {
      recommendations.wateringTime = 'evening';
      recommendations.wateringReason = 'No recent rain + low humidity - water in evening';
    } else {
      recommendations.wateringTime = 'morning';
      recommendations.wateringReason = 'No significant rain in past/future 3 days';
    }
    
    recommendations.suggestions.push(recommendations.wateringReason);
    
    // Add intensity suggestion based on crop water need
    if (crop.waterNeed === 'high') {
      recommendations.suggestions.push(`Deep watering recommended for ${crop.name}`);
    } else if (crop.waterNeed === 'low') {
      recommendations.suggestions.push(`Light watering sufficient for ${crop.name}`);
    }
    
    return recommendations;
  }

  // Rule 6: Light current rain (1-5mm) - Check other conditions
  if (currentRain >= 1 && currentRain <= 5) {
    if (crop.waterNeed === 'high' && weather.temp > 28) {
      recommendations.shouldWater = true;
      recommendations.wateringTime = 'evening';
      recommendations.wateringReason = 'Light rain + high temp + high-water crop - supplement with evening watering';
      recommendations.suggestions.push(recommendations.wateringReason);
    } else {
      recommendations.shouldWater = false;
      recommendations.wateringTime = 'none';
      recommendations.wateringReason = 'Light rain today is sufficient';
      recommendations.suggestions.push(recommendations.wateringReason);
    }
    return recommendations;
  }

  // Default: Normal watering schedule based on crop needs
  if (crop.waterNeed === 'high') {
    recommendations.shouldWater = true;
    recommendations.wateringTime = 'morning';
    recommendations.wateringReason = `Regular watering for high-water crop`;
    recommendations.suggestions.push(recommendations.wateringReason);
  } else if (crop.waterNeed === 'medium') {
    recommendations.shouldWater = weather.humidity < 60;
    recommendations.wateringTime = recommendations.shouldWater ? 'evening' : 'none';
    recommendations.wateringReason = recommendations.shouldWater 
      ? 'Moderate watering due to dry conditions'
      : 'Humidity sufficient - skip watering';
    recommendations.suggestions.push(recommendations.wateringReason);
  } else {
    // Low water need crops
    recommendations.shouldWater = weather.humidity < 40;
    recommendations.wateringTime = recommendations.shouldWater ? 'evening' : 'none';
    recommendations.wateringReason = recommendations.shouldWater
      ? 'Very dry conditions - light watering needed'
      : 'Low-water crop doing well without watering';
    recommendations.suggestions.push(recommendations.wateringReason);
  }

  return recommendations;
}

/**
 * Get batch recommendations for multiple crops
 */
export function getBatchRecommendations(
  crops: CropData[],
  weather: WeatherData,
  rainLast3Days: number = 0,
  rainNext3Days: number = 0
): CropRecommendation[] {
  return crops.map((crop) => getCropRecommendation(crop, weather, rainLast3Days, rainNext3Days));
}