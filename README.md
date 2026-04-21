# Weather App

Check the current weather on any city on the planet. Switch between metric and imperial units.

![Alt img](https://images.ctfassets.net/zlsyc9paq6sa/3uBrJ07WSM40FpolgjInHY/7d886cb4187b52194bf9b63c183a1d3a/1627637330_x.gif)

## Features

1. User's ability to search cities

2. Current local time and date

3. Temperatures and humidity

4. Wind speed and direction

5. Sunrise and sunset times

6. Metric vs Imperial system

7. Error handling and loading info

## Installation

1. `git clone https://github.com/madzadev/weather-app.git`

2. `cd weather-app`

3. `npm install`

4. Log-in to [Openweathermap.com](https://openweathermap.org/)

5. Create an API key

6. `cp .env.example .env.local`

7. Paste API key for `OPENWEATHER_API_KEY`

8. `npm run dev`

## Contributions

Any feature requests and pull requests are welcome!

## Refactoring to open-meteo API

### Changes made

- Replaced OpenWeather API with Open-Meteo
- Added a local configuration file (`config.json`) for the following values :
  - The name displayed for the city
  - The country code displayed next to it
  - The coordinates (longitude and latitude) required to call the API
- Added a validation step to check the configuration file
- Removed search functionality in favor of configuration-based location
- Implemented hourly data refresh
- Added a data refactoring helper to match the new API structure
- Implemented a weather code → icon mapping to preserve existing UI

### Notes

- Weather data may slightly differ from the original API due to different data sources
- Icon mapping is simplified and groups similar weather conditions
- I did not edit the rest of the Readm.me file, but I noticed that the GIF preview still shows the searchbar which the exercise requirements had me remove, so it is not entirely accurate anymore.

## License

The project is under [MIT license](https://choosealicense.com/licenses/mit/).
