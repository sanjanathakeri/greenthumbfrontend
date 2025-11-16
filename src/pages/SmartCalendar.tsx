// // // src/pages/SmartCalendar.tsx - WITH DATABASE INTEGRATION

// // import { useState, useEffect } from 'react';
// // import { motion } from 'framer-motion';
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Input } from '@/components/ui/input';
// // import { Badge } from '@/components/ui/badge';
// // import {
// //   Cloud,
// //   CloudRain,
// //   Sun,
// //   Droplets,
// //   Wind,
// //   ThermometerSun,
// //   MapPin,
// //   Plus,
// //   X,
// //   AlertTriangle,
// //   CheckCircle,
// //   Clock,
// //   Loader,
// // } from 'lucide-react';
// // import {
// //   getCurrentWeather,
// //   getUserLocation,
// //   getCityFromCoords,
// //     getDetailedLocation,
// //   getWeatherIconUrl,
// //   WeatherData,
// //   getCurrentWeatherByCoords,
// // } from '@/services/weatherApi';
// // import {
// //   AVAILABLE_CROPS,
// //   getCropRecommendation,
// //   CropData,
// //   CropRecommendation,
// // } from '@/utils/cropRecommendations';
// // import { getMyCrops, addCrop, removeCrop } from '@/services/cropsApi';

// // const SmartCalendar = () => {
// //   const [location, setLocation] = useState('Bengaluru');
// //   const [weather, setWeather] = useState<WeatherData | null>(null);
// //   const [selectedCrops, setSelectedCrops] = useState<CropData[]>([]);
// //   const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState<string | null>(null);
// //   const [showCropSelector, setShowCropSelector] = useState(false);
// //   const [searchQuery, setSearchQuery] = useState('');

// //   // Load user's crops from database on mount
// //   useEffect(() => {
// //     loadUserCrops();
// //   }, []);

// //   // Load weather when location changes
// //   useEffect(() => {
// //     loadWeather();
// //   }, [location]);

// //   // Update recommendations when weather or crops change
// //   useEffect(() => {
// //     if (weather && selectedCrops.length > 0) {
// //       const recs = selectedCrops.map((crop) => getCropRecommendation(crop, weather));
// //       setRecommendations(recs);
// //     } else {
// //       setRecommendations([]);
// //     }
// //   }, [weather, selectedCrops]);

// //   const loadUserCrops = async () => {
// //     try {
// //       const cropIds = await getMyCrops();
// //       const crops = cropIds
// //         .map((id) => AVAILABLE_CROPS.find((c) => c.id === id))
// //         .filter((c): c is CropData => c !== undefined);
// //       setSelectedCrops(crops);
// //     } catch (err) {
// //       console.error('Failed to load crops:', err);
// //     }
// //   };

// //   const loadWeather = async () => {
// //     setLoading(true);
// //     setError(null);

// //     try {
// //       const weatherData = await getCurrentWeather(location);
// //       setWeather(weatherData);
// //     } catch (err) {
// //       setError('Failed to load weather data. Please check the city name.');
// //       console.error('Weather error:', err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // const useCurrentLocation = async () => {
// //   //   setLoading(true);
// //   //   setError(null);

// //   //   try {
// //   //     const coords = await getUserLocation();
// //   //     const locationData = await getCityFromCoords(coords.latitude, coords.longitude);
// //   //     setLocation(locationData.city);
// //   //   } catch (err) {
// //   //     setError('Failed to get your location. Please enter manually.');
// //   //     console.error('Location error:', err);
// //   //   } finally {
// //   //     setLoading(false);
// //   //   }
// //   // };
// //   const useCurrentLocation = async () => {
// //   setLoading(true);
// //   setError(null);

// //   try {
// //     const coords = await getUserLocation();
// //     const locationData = await getDetailedLocation(coords.latitude, coords.longitude); // CHANGED
// //     setLocation(locationData.displayName); // CHANGED - Use full display name
    
// //     // Also fetch weather for these exact coordinates
// //     const weatherData = await getCurrentWeatherByCoords(coords.latitude, coords.longitude);
// //     setWeather(weatherData);
// //   } catch (err) {
// //     setError('Failed to get your location. Please enter manually.');
// //     console.error('Location error:', err);
// //   } finally {
// //     setLoading(false);
// //   }
// // };

// //   const handleAddCrop = async (crop: CropData) => {
// //     try {
// //       await addCrop(crop.id);
// //       setSelectedCrops([...selectedCrops, crop]);
// //       setShowCropSelector(false);
// //       setSearchQuery('');
// //     } catch (err: any) {
// //       setError(err.message || 'Failed to add crop');
// //     }
// //   };

// //   const handleRemoveCrop = async (cropId: string) => {
// //     try {
// //       await removeCrop(cropId);
// //       setSelectedCrops(selectedCrops.filter((c) => c.id !== cropId));
// //     } catch (err: any) {
// //       setError(err.message || 'Failed to remove crop');
// //     }
// //   };

// //   const filteredCrops = AVAILABLE_CROPS.filter(
// //     (crop) =>
// //       crop.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
// //       !selectedCrops.find((c) => c.id === crop.id)
// //   );

// //   const getStatusColor = (status: string) => {
// //     switch (status) {
// //       case 'optimal':
// //         return 'bg-green-100 text-green-800 border-green-300';
// //       case 'warning':
// //         return 'bg-yellow-100 text-yellow-800 border-yellow-300';
// //       case 'alert':
// //         return 'bg-red-100 text-red-800 border-red-300';
// //       default:
// //         return 'bg-gray-100 text-gray-800 border-gray-300';
// //     }
// //   };

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <motion.div
// //         initial={{ y: 20, opacity: 0 }}
// //         animate={{ y: 0, opacity: 1 }}
// //         className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 shadow-lg"
// //       >
// //         <div className="relative z-10">
// //           <h1 className="text-4xl font-bold text-white mb-2">🌦️ Smart Weather Calendar</h1>
// //           <p className="text-blue-50 text-lg">
// //             AI-powered crop recommendations based on real-time weather
// //           </p>
// //         </div>
// //         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
// //       </motion.div>

// //       {/* Location & Weather Card */}
// //       <Card className="shadow-lg">
// //         <CardHeader>
// //           <CardTitle className="flex items-center justify-between">
// //             <span className="flex items-center gap-2">
// //               <MapPin className="h-5 w-5 text-primary" />
// //               Current Location & Weather
// //             </span>
// //             <Button size="sm" variant="outline" onClick={useCurrentLocation} disabled={loading}>
// //               <MapPin className="h-4 w-4 mr-2" />
// //               Use My Location
// //             </Button>
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent className="space-y-4">
// //           <div className="flex gap-2">
// //             <Input
// //               placeholder="Enter city name..."
// //               value={location}
// //               onChange={(e) => setLocation(e.target.value)}
// //               onKeyPress={(e) => e.key === 'Enter' && loadWeather()}
// //             />
// //             <Button onClick={loadWeather} disabled={loading}>
// //               {loading ? <Loader className="h-4 w-4 animate-spin" /> : 'Update'}
// //             </Button>
// //           </div>

// //           {error && (
// //             <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
// //               {error}
// //             </div>
// //           )}

// //           {weather && !loading && (
// //             <motion.div
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               className="grid grid-cols-2 md:grid-cols-4 gap-4"
// //             >
// //               <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
// //                 <div className="flex items-center gap-2 mb-2">
// //                   <img
// //                     src={getWeatherIconUrl(weather.icon)}
// //                     alt={weather.description}
// //                     className="w-12 h-12"
// //                   />
// //                   <div>
// //                     <p className="text-2xl font-bold text-blue-900">{weather.temp.toFixed(1)}°C</p>
// //                     <p className="text-xs text-blue-700 capitalize">{weather.description}</p>
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border-2 border-cyan-200">
// //                 <Droplets className="h-6 w-6 text-cyan-600 mb-2" />
// //                 <p className="text-sm text-cyan-700">Humidity</p>
// //                 <p className="text-xl font-bold text-cyan-900">{weather.humidity}%</p>
// //               </div>

// //               <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border-2 border-orange-200">
// //                 <Wind className="h-6 w-6 text-orange-600 mb-2" />
// //                 <p className="text-sm text-orange-700">Wind Speed</p>
// //                 <p className="text-xl font-bold text-orange-900">{weather.wind_speed.toFixed(1)} m/s</p>
// //               </div>

// //               <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
// //                 <CloudRain className="h-6 w-6 text-purple-600 mb-2" />
// //                 <p className="text-sm text-purple-700">Rainfall</p>
// //                 <p className="text-xl font-bold text-purple-900">{weather.rain?.toFixed(1) || 0} mm</p>
// //               </div>
// //             </motion.div>
// //           )}
// //         </CardContent>
// //       </Card>

// //       {/* My Crops Section */}
// //       <Card className="shadow-lg">
// //         <CardHeader>
// //           <CardTitle className="flex items-center justify-between">
// //             <span>My Crops ({selectedCrops.length})</span>
// //             <Button size="sm" onClick={() => setShowCropSelector(!showCropSelector)}>
// //               <Plus className="h-4 w-4 mr-2" />
// //               Add Crop
// //             </Button>
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent className="space-y-4">
// //           {showCropSelector && (
// //             <motion.div
// //               initial={{ opacity: 0, y: -10 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200"
// //             >
// //               <Input
// //                 placeholder="Search crops..."
// //                 value={searchQuery}
// //                 onChange={(e) => setSearchQuery(e.target.value)}
// //                 className="mb-3"
// //               />
// //               <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto">
// //                 {filteredCrops.map((crop) => (
// //                   <Button
// //                     key={crop.id}
// //                     variant="outline"
// //                     className="justify-start"
// //                     onClick={() => handleAddCrop(crop)}
// //                   >
// //                     <span className="text-2xl mr-2">{crop.icon}</span>
// //                     {crop.name}
// //                   </Button>
// //                 ))}
// //               </div>
// //             </motion.div>
// //           )}

// //           {selectedCrops.length === 0 ? (
// //             <div className="text-center py-8 text-muted-foreground">
// //               <p>No crops selected. Click "Add Crop" to get started!</p>
// //             </div>
// //           ) : (
// //             <div className="flex flex-wrap gap-2">
// //               {selectedCrops.map((crop) => (
// //                 <Badge key={crop.id} variant="secondary" className="text-sm py-2 px-3">
// //                   <span className="text-xl mr-2">{crop.icon}</span>
// //                   {crop.name}
// //                   <button
// //                     onClick={() => handleRemoveCrop(crop.id)}
// //                     className="ml-2 hover:text-red-600"
// //                   >
// //                     <X className="h-3 w-3" />
// //                   </button>
// //                 </Badge>
// //               ))}
// //             </div>
// //           )}
// //         </CardContent>
// //       </Card>

// //       {/* Recommendations */}
// //       {recommendations.length > 0 && weather && (
// //         <div className="space-y-4">
// //           <h2 className="text-2xl font-bold">Today's Recommendations</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //             {recommendations.map((rec) => (
// //               <motion.div
// //                 key={rec.crop.id}
// //                 initial={{ opacity: 0, scale: 0.95 }}
// //                 animate={{ opacity: 1, scale: 1 }}
// //               >
// //                 <Card className={`border-2 ${getStatusColor(rec.status)}`}>
// //                   <CardHeader className="pb-3">
// //                     <CardTitle className="flex items-center justify-between">
// //                       <span className="flex items-center gap-2">
// //                         <span className="text-3xl">{rec.crop.icon}</span>
// //                         {rec.crop.name}
// //                       </span>
// //                       {rec.status === 'optimal' && <CheckCircle className="h-5 w-5 text-green-600" />}
// //                       {rec.status === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
// //                       {rec.status === 'alert' && <AlertTriangle className="h-5 w-5 text-red-600" />}
// //                     </CardTitle>
// //                   </CardHeader>
// //                   <CardContent className="space-y-3">
// //                     <div className="p-3 bg-white rounded-lg border">
// //                       <div className="flex items-center gap-2 mb-2">
// //                         <Droplets className="h-4 w-4 text-blue-600" />
// //                         <span className="font-semibold">Watering</span>
// //                       </div>
// //                       {rec.shouldWater ? (
// //                         <div className="flex items-center gap-2 text-sm">
// //                           <Clock className="h-4 w-4" />
// //                           <span>
// //                             Water in the <strong>{rec.wateringTime}</strong>
// //                           </span>
// //                         </div>
// //                       ) : (
// //                         <p className="text-sm text-gray-600">No watering needed today</p>
// //                       )}
// //                     </div>

// //                     {rec.warnings.length > 0 && (
// //                       <div className="space-y-1">
// //                         {rec.warnings.map((warning, idx) => (
// //                           <div key={idx} className="flex items-start gap-2 text-sm">
// //                             <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
// //                             <span>{warning}</span>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     )}

// //                     {rec.suggestions.length > 0 && (
// //                       <div className="space-y-1">
// //                         {rec.suggestions.map((suggestion, idx) => (
// //                           <div key={idx} className="flex items-start gap-2 text-sm">
// //                             <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
// //                             <span>{suggestion}</span>
// //                           </div>
// //                         ))}
// //                       </div>
// //                     )}
// //                   </CardContent>
// //                 </Card>
// //               </motion.div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SmartCalendar;
// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import {
//   Cloud,
//   CloudRain,
//   Sun,
//   Droplets,
//   Wind,
//   ThermometerSun,
//   MapPin,
//   Plus,
//   X,
//   AlertTriangle,
//   CheckCircle,
//   Clock,
//   Loader,
// } from 'lucide-react';
// import {
//   getCurrentWeather,
//   getUserLocation,
//   getDetailedLocation,
//   getWeatherIconUrl,
//   WeatherData,
//   getCurrentWeatherByCoords,
//   searchLocations,
//   LocationData,
// } from '@/services/weatherApi';
// import {
//   AVAILABLE_CROPS,
//   getCropRecommendation,
//   CropData,
//   CropRecommendation,
// } from '@/utils/cropRecommendations';
// import { getMyCrops, addCrop, removeCrop } from '@/services/cropsApi';

// const SmartCalendar = () => {
//   // State for location - store coordinates separately
//   const [locationDisplay, setLocationDisplay] = useState('Bengaluru');
//   const [coordinates, setCoordinates] = useState<{ lat: number; lon: number }>({
//     lat: 12.9716,
//     lon: 77.5946, // Default: Bengaluru
//   });
  
//   const [weather, setWeather] = useState<WeatherData | null>(null);
//   const [selectedCrops, setSelectedCrops] = useState<CropData[]>([]);
//   const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [showCropSelector, setShowCropSelector] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [locationSearchQuery, setLocationSearchQuery] = useState('');
//   const [locationSuggestions, setLocationSuggestions] = useState<LocationData[]>([]);
//   const [showLocationSearch, setShowLocationSearch] = useState(false);

//   // Load user's crops from database on mount
//   useEffect(() => {
//     loadUserCrops();
//   }, []);

//   // Load weather on mount and when coordinates change
//   useEffect(() => {
//     loadWeather();
//   }, [coordinates]);

//   // Update recommendations when weather or crops change
//   useEffect(() => {
//     if (weather && selectedCrops.length > 0) {
//       const recs = selectedCrops.map((crop) => getCropRecommendation(crop, weather));
//       setRecommendations(recs);
//     } else {
//       setRecommendations([]);
//     }
//   }, [weather, selectedCrops]);

//   // Search locations as user types
//   useEffect(() => {
//     const searchTimer = setTimeout(async () => {
//       if (locationSearchQuery.length >= 3) {
//         const results = await searchLocations(locationSearchQuery);
//         setLocationSuggestions(results);
//       } else {
//         setLocationSuggestions([]);
//       }
//     }, 300);

//     return () => clearTimeout(searchTimer);
//   }, [locationSearchQuery]);

//   const loadUserCrops = async () => {
//     try {
//       const cropIds = await getMyCrops();
//       const crops = cropIds
//         .map((id) => AVAILABLE_CROPS.find((c) => c.id === id))
//         .filter((c): c is CropData => c !== undefined);
//       setSelectedCrops(crops);
//     } catch (err) {
//       console.error('Failed to load crops:', err);
//     }
//   };

//   const loadWeather = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       console.log('🌍 Loading weather for coordinates:', coordinates);
      
//       // ALWAYS use coordinates - most reliable method
//       const weatherData = await getCurrentWeatherByCoords(coordinates.lat, coordinates.lon);
//       setWeather(weatherData);
      
//       console.log('✅ Weather loaded successfully');
//     } catch (err: any) {
//       setError('Failed to load weather data. Please try again.');
//       console.error('❌ Weather error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const useCurrentLocation = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       console.log('📍 Getting user location...');
//       const userCoords = await getUserLocation();
      
//       console.log('📍 Got coordinates:', userCoords.latitude, userCoords.longitude);
      
//       // Get location name for display
//       const locationData = await getDetailedLocation(userCoords.latitude, userCoords.longitude);
      
//       // Update both display name and coordinates
//       setLocationDisplay(locationData.displayName);
//       setCoordinates({ lat: userCoords.latitude, lon: userCoords.longitude });
      
//       console.log('✅ Location set to:', locationData.displayName);
      
//       // Weather will auto-load via useEffect
//     } catch (err: any) {
//       setError('Failed to get your location. Please search manually.');
//       console.error('❌ Location error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLocationSelect = (location: LocationData) => {
//     console.log('📍 Location selected:', location.displayName);
//     setLocationDisplay(location.displayName);
//     setCoordinates({ lat: location.lat, lon: location.lon });
//     setShowLocationSearch(false);
//     setLocationSearchQuery('');
//     setLocationSuggestions([]);
//     // Weather will auto-load via useEffect
//   };

//   const handleAddCrop = async (crop: CropData) => {
//     try {
//       await addCrop(crop.id);
//       setSelectedCrops([...selectedCrops, crop]);
//       setShowCropSelector(false);
//       setSearchQuery('');
//     } catch (err: any) {
//       setError(err.message || 'Failed to add crop');
//     }
//   };

//   const handleRemoveCrop = async (cropId: string) => {
//     try {
//       await removeCrop(cropId);
//       setSelectedCrops(selectedCrops.filter((c) => c.id !== cropId));
//     } catch (err: any) {
//       setError(err.message || 'Failed to remove crop');
//     }
//   };

//   const filteredCrops = AVAILABLE_CROPS.filter(
//     (crop) =>
//       crop.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
//       !selectedCrops.find((c) => c.id === crop.id)
//   );

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'optimal':
//         return 'bg-green-100 text-green-800 border-green-300';
//       case 'warning':
//         return 'bg-yellow-100 text-yellow-800 border-yellow-300';
//       case 'alert':
//         return 'bg-red-100 text-red-800 border-red-300';
//       default:
//         return 'bg-gray-100 text-gray-800 border-gray-300';
//     }
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <motion.div
//         initial={{ y: 20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 shadow-lg"
//       >
//         <div className="relative z-10">
//           <h1 className="text-4xl font-bold text-white mb-2">🌦️ Smart Weather Calendar</h1>
//           <p className="text-blue-50 text-lg">
//             AI-powered crop recommendations based on real-time weather
//           </p>
//         </div>
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
//       </motion.div>

//       {/* Location & Weather Card */}
//       <Card className="shadow-lg">
//         <CardHeader>
//           <CardTitle className="flex items-center justify-between">
//             <span className="flex items-center gap-2">
//               <MapPin className="h-5 w-5 text-primary" />
//               Current Location & Weather
//             </span>
//             <Button size="sm" variant="outline" onClick={useCurrentLocation} disabled={loading}>
//               <MapPin className="h-4 w-4 mr-2" />
//               Use My Location
//             </Button>
//           </CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           {/* Location Search */}
//           <div className="relative">
//             <div className="flex gap-2">
//               <div className="flex-1 relative">
//                 <Input
//                   placeholder="Search for a city or place..."
//                   value={showLocationSearch ? locationSearchQuery : locationDisplay}
//                   onChange={(e) => {
//                     setLocationSearchQuery(e.target.value);
//                     setShowLocationSearch(true);
//                   }}
//                   onFocus={() => setShowLocationSearch(true)}
//                 />
                
//                 {/* Location Suggestions Dropdown */}
//                 {showLocationSearch && locationSuggestions.length > 0 && (
//                   <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
//                     {locationSuggestions.map((loc, idx) => (
//                       <button
//                         key={idx}
//                         onClick={() => handleLocationSelect(loc)}
//                         className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b last:border-b-0"
//                       >
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
//                           <div>
//                             <div className="font-medium text-sm">{loc.displayName}</div>
//                             {loc.area && (
//                               <div className="text-xs text-gray-500">{loc.area}</div>
//                             )}
//                           </div>
//                         </div>
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
              
//               <Button onClick={loadWeather} disabled={loading}>
//                 {loading ? <Loader className="h-4 w-4 animate-spin" /> : 'Refresh'}
//               </Button>
//             </div>
            
//             {showLocationSearch && locationSearchQuery.length >= 3 && locationSuggestions.length === 0 && (
//               <div className="text-sm text-gray-500 mt-2">
//                 Type at least 3 characters to search...
//               </div>
//             )}
//           </div>

//           {error && (
//             <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-start gap-2">
//               <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
//               <span>{error}</span>
//             </div>
//           )}

//           {weather && !loading && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="grid grid-cols-2 md:grid-cols-4 gap-4"
//             >
//               <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
//                 <div className="flex items-center gap-2 mb-2">
//                   <img
//                     src={getWeatherIconUrl(weather.icon)}
//                     alt={weather.description}
//                     className="w-12 h-12"
//                   />
//                   <div>
//                     <p className="text-2xl font-bold text-blue-900">{weather.temp.toFixed(1)}°C</p>
//                     <p className="text-xs text-blue-700 capitalize">{weather.description}</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border-2 border-cyan-200">
//                 <Droplets className="h-6 w-6 text-cyan-600 mb-2" />
//                 <p className="text-sm text-cyan-700">Humidity</p>
//                 <p className="text-xl font-bold text-cyan-900">{weather.humidity}%</p>
//               </div>

//               <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border-2 border-orange-200">
//                 <Wind className="h-6 w-6 text-orange-600 mb-2" />
//                 <p className="text-sm text-orange-700">Wind Speed</p>
//                 <p className="text-xl font-bold text-orange-900">{weather.wind_speed.toFixed(1)} m/s</p>
//               </div>

//               <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
//                 <CloudRain className="h-6 w-6 text-purple-600 mb-2" />
//                 <p className="text-sm text-purple-700">Rainfall</p>
//                 <p className="text-xl font-bold text-purple-900">{weather.rain?.toFixed(1) || 0} mm</p>
//               </div>
//             </motion.div>
//           )}
//         </CardContent>
//       </Card>

//       {/* Rest of your component stays the same... */}
//       {/* My Crops Section */}
//       <Card className="shadow-lg">
//         <CardHeader>
//           <CardTitle className="flex items-center justify-between">
//             <span>My Crops ({selectedCrops.length})</span>
//             <Button size="sm" onClick={() => setShowCropSelector(!showCropSelector)}>
//               <Plus className="h-4 w-4 mr-2" />
//               Add Crop
//             </Button>
//           </CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           {showCropSelector && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200"
//             >
//               <Input
//                 placeholder="Search crops..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="mb-3"
//               />
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto">
//                 {filteredCrops.map((crop) => (
//                   <Button
//                     key={crop.id}
//                     variant="outline"
//                     className="justify-start"
//                     onClick={() => handleAddCrop(crop)}
//                   >
//                     <span className="text-2xl mr-2">{crop.icon}</span>
//                     {crop.name}
//                   </Button>
//                 ))}
//               </div>
//             </motion.div>
//           )}

//           {selectedCrops.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">
//               <p>No crops selected. Click "Add Crop" to get started!</p>
//             </div>
//           ) : (
//             <div className="flex flex-wrap gap-2">
//               {selectedCrops.map((crop) => (
//                 <Badge key={crop.id} variant="secondary" className="text-sm py-2 px-3">
//                   <span className="text-xl mr-2">{crop.icon}</span>
//                   {crop.name}
//                   <button
//                     onClick={() => handleRemoveCrop(crop.id)}
//                     className="ml-2 hover:text-red-600"
//                   >
//                     <X className="h-3 w-3" />
//                   </button>
//                 </Badge>
//               ))}
//             </div>
//           )}
//         </CardContent>
//       </Card>

//       {/* Recommendations */}
//       {recommendations.length > 0 && weather && (
//         <div className="space-y-4">
//           <h2 className="text-2xl font-bold">Today's Recommendations</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {recommendations.map((rec) => (
//               <motion.div
//                 key={rec.crop.id}
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//               >
//                 <Card className={`border-2 ${getStatusColor(rec.status)}`}>
//                   <CardHeader className="pb-3">
//                     <CardTitle className="flex items-center justify-between">
//                       <span className="flex items-center gap-2">
//                         <span className="text-3xl">{rec.crop.icon}</span>
//                         {rec.crop.name}
//                       </span>
//                       {rec.status === 'optimal' && <CheckCircle className="h-5 w-5 text-green-600" />}
//                       {rec.status === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
//                       {rec.status === 'alert' && <AlertTriangle className="h-5 w-5 text-red-600" />}
//                     </CardTitle>
//                   </CardHeader>
//                   <CardContent className="space-y-3">
//                     <div className="p-3 bg-white rounded-lg border">
//                       <div className="flex items-center gap-2 mb-2">
//                         <Droplets className="h-4 w-4 text-blue-600" />
//                         <span className="font-semibold">Watering</span>
//                       </div>
//                       {rec.shouldWater ? (
//                         <div className="flex items-center gap-2 text-sm">
//                           <Clock className="h-4 w-4" />
//                           <span>
//                             Water in the <strong>{rec.wateringTime}</strong>
//                           </span>
//                         </div>
//                       ) : (
//                         <p className="text-sm text-gray-600">No watering needed today</p>
//                       )}
//                     </div>

//                     {rec.warnings.length > 0 && (
//                       <div className="space-y-1">
//                         {rec.warnings.map((warning, idx) => (
//                           <div key={idx} className="flex items-start gap-2 text-sm">
//                             <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
//                             <span>{warning}</span>
//                           </div>
//                         ))}
//                       </div>
//                     )}

//                     {rec.suggestions.length > 0 && (
//                       <div className="space-y-1">
//                         {rec.suggestions.map((suggestion, idx) => (
//                           <div key={idx} className="flex items-start gap-2 text-sm">
//                             <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
//                             <span>{suggestion}</span>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SmartCalendar;
// src/pages/SmartCalendar.tsx - WITH WEATHER INTELLIGENCE (Past + Present + Future)

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Cloud,
  CloudRain,
  Sun,
  Droplets,
  Wind,
  ThermometerSun,
  MapPin,
  Plus,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  Loader,
  Calendar,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  getCurrentWeather,
  getUserLocation,
  getDetailedLocation,
  getWeatherIconUrl,
  WeatherData,
  getCurrentWeatherByCoords,
  searchLocations,
  LocationData,
  getWeatherIntelligence,
  WeatherIntelligence,
  ForecastData,
} from '@/services/weatherApi';
import {
  AVAILABLE_CROPS,
  getCropRecommendation,
  getBatchRecommendations,
  CropData,
  CropRecommendation,
} from '@/utils/cropRecommendations';
import { getMyCrops, addCrop, removeCrop } from '@/services/cropsApi';

const SmartCalendar = () => {
  // State for location - store coordinates separately
  const [locationDisplay, setLocationDisplay] = useState('Bengaluru');
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number }>({
    lat: 12.9716,
    lon: 77.5946, // Default: Bengaluru
  });
  
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherIntelligence, setWeatherIntelligence] = useState<WeatherIntelligence | null>(null);
  const [selectedCrops, setSelectedCrops] = useState<CropData[]>([]);
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCropSelector, setShowCropSelector] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationSearchQuery, setLocationSearchQuery] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState<LocationData[]>([]);
  const [showLocationSearch, setShowLocationSearch] = useState(false);

  // Load user's crops from database on mount
  useEffect(() => {
    loadUserCrops();
  }, []);

  // Load weather intelligence when coordinates change
  useEffect(() => {
    loadWeatherIntelligence();
  }, [coordinates]);

  // Update recommendations when weather intelligence or crops change
  useEffect(() => {
    if (weatherIntelligence && selectedCrops.length > 0) {
      const recs = getBatchRecommendations(
        selectedCrops,
        weatherIntelligence.current,
        weatherIntelligence.totalRainLast3Days,
        weatherIntelligence.totalRainNext3Days
      );
      setRecommendations(recs);
    } else {
      setRecommendations([]);
    }
  }, [weatherIntelligence, selectedCrops]);

  // Search locations as user types
  useEffect(() => {
    const searchTimer = setTimeout(async () => {
      if (locationSearchQuery.length >= 3) {
        const results = await searchLocations(locationSearchQuery);
        setLocationSuggestions(results);
      } else {
        setLocationSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [locationSearchQuery]);

  const loadUserCrops = async () => {
    try {
      const cropIds = await getMyCrops();
      const crops = cropIds
        .map((id) => AVAILABLE_CROPS.find((c) => c.id === id))
        .filter((c): c is CropData => c !== undefined);
      setSelectedCrops(crops);
    } catch (err) {
      console.error('Failed to load crops:', err);
    }
  };

  const loadWeatherIntelligence = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('🧠 Loading weather intelligence for coordinates:', coordinates);
      
      // Get comprehensive weather data (past + present + future)
      const intelligence = await getWeatherIntelligence(coordinates.lat, coordinates.lon);
      
      setWeatherIntelligence(intelligence);
      setWeather(intelligence.current);
      
      console.log('✅ Weather intelligence loaded:', {
        rainLast3Days: intelligence.totalRainLast3Days,
        rainNext3Days: intelligence.totalRainNext3Days,
        avgHumidity: intelligence.avgHumidity,
      });
    } catch (err: any) {
      setError('Failed to load weather data. Please try again.');
      console.error('❌ Weather error:', err);
    } finally {
      setLoading(false);
    }
  };

  const useCurrentLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('📍 Getting user location...');
      const userCoords = await getUserLocation();
      
      console.log('📍 Got coordinates:', userCoords.latitude, userCoords.longitude);
      
      // Get location name for display
      const locationData = await getDetailedLocation(userCoords.latitude, userCoords.longitude);
      
      // Update both display name and coordinates
      setLocationDisplay(locationData.displayName);
      setCoordinates({ lat: userCoords.latitude, lon: userCoords.longitude });
      
      console.log('✅ Location set to:', locationData.displayName);
      
      // Weather will auto-load via useEffect
    } catch (err: any) {
      setError('Failed to get your location. Please search manually.');
      console.error('❌ Location error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (location: LocationData) => {
    console.log('📍 Location selected:', location.displayName);
    setLocationDisplay(location.displayName);
    setCoordinates({ lat: location.lat, lon: location.lon });
    setShowLocationSearch(false);
    setLocationSearchQuery('');
    setLocationSuggestions([]);
    // Weather will auto-load via useEffect
  };

  const handleAddCrop = async (crop: CropData) => {
    try {
      await addCrop(crop.id);
      setSelectedCrops([...selectedCrops, crop]);
      setShowCropSelector(false);
      setSearchQuery('');
    } catch (err: any) {
      setError(err.message || 'Failed to add crop');
    }
  };

  const handleRemoveCrop = async (cropId: string) => {
    try {
      await removeCrop(cropId);
      setSelectedCrops(selectedCrops.filter((c) => c.id !== cropId));
    } catch (err: any) {
      setError(err.message || 'Failed to remove crop');
    }
  };

  const filteredCrops = AVAILABLE_CROPS.filter(
    (crop) =>
      crop.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !selectedCrops.find((c) => c.id === crop.id)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'alert':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 shadow-lg"
      >
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white mb-2">🌦️ Smart Weather Calendar</h1>
          <p className="text-blue-50 text-lg">
            AI-powered crop recommendations with 7-day weather intelligence
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      </motion.div>

      {/* Location & Weather Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Current Location & Weather
            </span>
            <Button size="sm" variant="outline" onClick={useCurrentLocation} disabled={loading}>
              <MapPin className="h-4 w-4 mr-2" />
              Use My Location
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Location Search */}
          <div className="relative">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Input
                  placeholder="Search for a city or place..."
                  value={showLocationSearch ? locationSearchQuery : locationDisplay}
                  onChange={(e) => {
                    setLocationSearchQuery(e.target.value);
                    setShowLocationSearch(true);
                  }}
                  onFocus={() => setShowLocationSearch(true)}
                />
                
                {/* Location Suggestions Dropdown */}
                {showLocationSearch && locationSuggestions.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {locationSuggestions.map((loc, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleLocationSelect(loc)}
                        className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b last:border-b-0"
                      >
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                          <div>
                            <div className="font-medium text-sm">{loc.displayName}</div>
                            {loc.area && (
                              <div className="text-xs text-gray-500">{loc.area}</div>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <Button onClick={loadWeatherIntelligence} disabled={loading}>
                {loading ? <Loader className="h-4 w-4 animate-spin" /> : 'Refresh'}
              </Button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Current Weather Display */}
          {weather && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {/* Current Conditions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={getWeatherIconUrl(weather.icon)}
                      alt={weather.description}
                      className="w-12 h-12"
                    />
                    <div>
                      <p className="text-2xl font-bold text-blue-900">{weather.temp.toFixed(1)}°C</p>
                      <p className="text-xs text-blue-700 capitalize">{weather.description}</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border-2 border-cyan-200">
                  <Droplets className="h-6 w-6 text-cyan-600 mb-2" />
                  <p className="text-sm text-cyan-700">Humidity</p>
                  <p className="text-xl font-bold text-cyan-900">{weather.humidity}%</p>
                </div>

                <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border-2 border-orange-200">
                  <Wind className="h-6 w-6 text-orange-600 mb-2" />
                  <p className="text-sm text-orange-700">Wind Speed</p>
                  <p className="text-xl font-bold text-orange-900">{weather.wind_speed.toFixed(1)} m/s</p>
                </div>

                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
                  <CloudRain className="h-6 w-6 text-purple-600 mb-2" />
                  <p className="text-sm text-purple-700">Current Rain</p>
                  <p className="text-xl font-bold text-purple-900">{weather.rain?.toFixed(1) || 0} mm</p>
                </div>
              </div>

              {/* Weather Intelligence Summary */}
              {weatherIntelligence && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg border-2 border-indigo-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingDown className="h-5 w-5 text-indigo-600" />
                      <span className="font-semibold text-indigo-900">Last 3 Days</span>
                    </div>
                    <p className="text-2xl font-bold text-indigo-900">
                      {weatherIntelligence.totalRainLast3Days.toFixed(1)} mm
                    </p>
                    <p className="text-xs text-indigo-700">Total rainfall</p>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-900">Today</span>
                    </div>
                    <p className="text-2xl font-bold text-green-900">
                      {(weather.rain || 0).toFixed(1)} mm
                    </p>
                    <p className="text-xs text-green-700">Current rainfall</p>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg border-2 border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-amber-600" />
                      <span className="font-semibold text-amber-900">Next 3 Days</span>
                    </div>
                    <p className="text-2xl font-bold text-amber-900">
                      {weatherIntelligence.totalRainNext3Days.toFixed(1)} mm
                    </p>
                    <p className="text-xs text-amber-700">Expected rainfall</p>
                  </div>
                </div>
              )}

              {/* 5-Day Forecast */}
              {weatherIntelligence && weatherIntelligence.forecast.length > 0 && (
                <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    5-Day Forecast
                  </h3>
                  <div className="grid grid-cols-5 gap-2">
                    {weatherIntelligence.forecast.map((day, idx) => (
                      <div key={idx} className="text-center p-2 bg-white rounded border">
                        <p className="text-xs text-gray-600 mb-1">
                          {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </p>
                        <img
                          src={getWeatherIconUrl(day.icon)}
                          alt={day.description}
                          className="w-10 h-10 mx-auto"
                        />
                        <p className="text-sm font-bold">{day.temp.toFixed(0)}°C</p>
                        <div className="flex items-center justify-center gap-1 text-xs text-blue-600">
                          <Droplets className="h-3 w-3" />
                          <span>{day.rain.toFixed(0)}mm</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>

      {/* My Crops Section */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>My Crops ({selectedCrops.length})</span>
            <Button size="sm" onClick={() => setShowCropSelector(!showCropSelector)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Crop
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {showCropSelector && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200"
            >
              <Input
                placeholder="Search crops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mb-3"
              />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto">
                {filteredCrops.map((crop) => (
                  <Button
                    key={crop.id}
                    variant="outline"
                    className="justify-start"
                    onClick={() => handleAddCrop(crop)}
                  >
                    <span className="text-2xl mr-2">{crop.icon}</span>
                    {crop.name}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {selectedCrops.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No crops selected. Click "Add Crop" to get started!</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {selectedCrops.map((crop) => (
                <Badge key={crop.id} variant="secondary" className="text-sm py-2 px-3">
                  <span className="text-xl mr-2">{crop.icon}</span>
                  {crop.name}
                  <button
                    onClick={() => handleRemoveCrop(crop.id)}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Smart Recommendations with Weather Intelligence */}
      {recommendations.length > 0 && weather && weatherIntelligence && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Smart Recommendations</h2>
            <div className="text-sm text-muted-foreground">
              Based on 7-day weather analysis
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.map((rec) => (
              <motion.div
                key={rec.crop.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className={`border-2 ${getStatusColor(rec.status)}`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="text-3xl">{rec.crop.icon}</span>
                        {rec.crop.name}
                      </span>
                      {rec.status === 'optimal' && <CheckCircle className="h-5 w-5 text-green-600" />}
                      {rec.status === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
                      {rec.status === 'alert' && <AlertTriangle className="h-5 w-5 text-red-600" />}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {/* Watering Recommendation */}
                    <div className="p-3 bg-white rounded-lg border-2 border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold">Watering Decision</span>
                      </div>
                      {rec.shouldWater ? (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
                            <CheckCircle className="h-4 w-4" />
                            <span>Water in the <strong>{rec.wateringTime}</strong></span>
                          </div>
                          {rec.wateringReason && (
                            <p className="text-xs text-gray-600 pl-6">
                              💡 {rec.wateringReason}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                            <X className="h-4 w-4" />
                            <span>No watering needed</span>
                          </div>
                          {rec.wateringReason && (
                            <p className="text-xs text-gray-600 pl-6">
                              💡 {rec.wateringReason}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Warnings */}
                    {rec.warnings.length > 0 && (
                      <div className="space-y-1">
                        {rec.warnings.map((warning, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <span>{warning}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Suggestions */}
                    {rec.suggestions.length > 0 && (
                      <div className="space-y-1">
                        {rec.suggestions.slice(1).map((suggestion, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{suggestion}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartCalendar;