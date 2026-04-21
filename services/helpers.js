import {
  unixToLocalTime,
  kmToMiles,
  mpsToMph,
  timeTo12HourFormat,
} from "./converters";

import { getContentForWeatherCode } from "./weatherCodeMap";

export const getWindSpeed = (unitSystem, windInMps) =>
  unitSystem == "metric" ? windInMps : mpsToMph(windInMps);

export const getVisibility = (unitSystem, visibilityInMeters) =>
  unitSystem == "metric"
    ? (visibilityInMeters / 1000).toFixed(1)
    : kmToMiles(visibilityInMeters / 1000);

export const getTime = (unitSystem, currentTime, timezone) =>
  unitSystem == "metric"
    ? unixToLocalTime(currentTime, timezone)
    : timeTo12HourFormat(unixToLocalTime(currentTime, timezone));

export const getAMPM = (unitSystem, currentTime, timezone) =>
  unitSystem === "imperial"
    ? unixToLocalTime(currentTime, timezone).split(":")[0] >= 12
      ? "PM"
      : "AM"
    : "";

export const getWeekDay = (weatherData) => {
  const weekday = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return weekday[
    new Date((weatherData.dt + weatherData.timezone) * 1000).getUTCDay()
  ];
};

export const convertAPIDataToLegacyFormat = (apiData, config) => {
  const data = {
    coord: {
      lon: apiData.longitude,
      lat: apiData.latitude,
    },
    weather: [
      {
        description: getContentForWeatherCode(
          apiData.current.weather_code,
          apiData.current.is_day,
        ).description,
        icon: getContentForWeatherCode(
          apiData.current.weather_code,
          apiData.current.is_day,
        ).image,
      },
    ],
    main: {
      temp: apiData.current.temperature_2m,
      feels_like: apiData.current.apparent_temperature,
      temp_min: apiData.daily.temperature_2m_min[0],
      temp_max: apiData.daily.temperature_2m_max[0],
      pressure: apiData.current.pressure_msl,
      humidity: apiData.current.relative_humidity_2m,
      sea_level: apiData.current.pressure_msl,
      grnd_level: apiData.current.surface_pressure,
    },
    visibility: apiData.minutely_15.visibility[0], //find the current 15min entry
    wind: {
      speed: apiData.current.wind_speed_10m,
      deg: apiData.current.wind_direction_10m,
    },
    clouds: {
      all: apiData.current.cloud_cover,
    },
    dt: apiData.current.time,
    sys: {
      country: config.countryCode,
      sunrise: apiData.daily.sunrise[0],
      sunset: apiData.daily.sunset[0],
    },
    timezone: apiData.utc_offset_seconds,
    name: config.city,
  };

  // API doesn't provide current visibility, need to find most accurate value
  const now = Date.now();
  let indexOfClosestSlice = 0;
  apiData.minutely_15.time.forEach((sliceOf15, i) => {
    if (
      Math.abs(sliceOf15 - now) <
      apiData.minutely_15.time[indexOfClosestSlice] - now
    ) {
      indexOfClosestSlice = i;
    }
  });
  data.visibility = apiData.minutely_15.visibility[indexOfClosestSlice];

  return data;
};
