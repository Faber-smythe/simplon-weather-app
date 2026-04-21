export default async function handler(req, res) {
  const { latitude, longitude } = req.body.config;
  const getWeatherData = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&current=temperature_2m,apparent_temperature,relative_humidity_2m,surface_pressure,pressure_msl,wind_speed_10m,wind_direction_10m,cloud_cover,weather_code,is_day&minutely_15=visibility&timezone=auto&past_days=0&forecast_days=1&timeformat=unixtime`,
    // `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`,
  );

  const data = await getWeatherData.json();

  res.status(200).json(data);
}
