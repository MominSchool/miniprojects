// Weather App configuration
// ------------------------------------------------------------------
// 1. Get a FREE key at https://openweathermap.org/api (takes ~10 min to activate)
// 2. Replace the placeholder below with your real key
// 3. Save this file (it is git-ignored so your key stays private)
// ------------------------------------------------------------------

const CONFIG = {
  WEATHER_API_KEY: "your_api_key_here",
};

// Export for Node (only used if you ever run scripts.js under Node)
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
