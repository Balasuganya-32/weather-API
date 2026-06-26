async function getWeather() {
  const city = document.getElementById("cityInput").value;

  try {
    const response = await fetch(
      `https://wttr.in/${city}?format=j1`
    );

    const data = await response.json();

    document.getElementById("city").innerText = city;

    document.getElementById("temperature").innerText =
      "Temperature: " + data.current_condition[0].temp_C + " °C";

    document.getElementById("humidity").innerText =
      "Humidity: " + data.current_condition[0].humidity + "%";

    document.getElementById("wind").innerText =
      "Wind Speed: " + data.current_condition[0].windspeedKmph + " km/h";

    document.getElementById("condition").innerText =
      "Condition: " + data.current_condition[0].weatherDesc[0].value;

  } catch (error) {
    document.getElementById("error").innerText =
      "Unable to fetch weather data";
  }
}