const apiKey = "bdaba73538e6f9940a3974820f87f61b";
export default async function handler(req, res) {
  const { cityInput } = req.body;
  const getWeatherData = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&units=metric&appid=${apiKey}`,
  );
  const data = await getWeatherData.json();

  res.status(200).json(data);
}
