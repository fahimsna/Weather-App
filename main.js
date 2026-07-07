const apiKey = "4ea78e8d464c9276c339060b2480a70d";

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";

let cities = document.querySelector(".city");
let temparature = document.querySelector(".temp");
let humidities = document.querySelector(".humidity");
let winds = document.querySelector(".wind");
let searchBox = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");
let weatherImg = document.querySelector(".weather-icon");
async function checkWeather(city) {
  const firstResponse = await fetch(apiUrl + `&q=${city}` + `&appid=${apiKey}`);
  const finalResponse = await firstResponse.json();
  console.log(finalResponse);

  cities.innerHTML = finalResponse.name;
  temparature.innerHTML = `${Math.round(finalResponse.main.temp)}°C `;
  humidities.innerHTML = `${finalResponse.main.humidity}%`;
  winds.innerHTML = `${finalResponse.wind.speed}km/h`;

  if (finalResponse.weather[0].main == "Clouds") {
    weatherImg.src = "images/clouds.png";
  } else if (finalResponse.weather[0].main == "Rain") {
    weatherImg.src = "images/rain.png";
  } else if (finalResponse.weather[0].main == "Dizzle") {
    weatherImg.src = "images/dizzle.png";
  } else if (finalResponse.weather[0].main == "Mist") {
    weatherImg.src = "images/mist.png";
  } else {
    weatherImg.src = "images/snow.png";
  }
}
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
