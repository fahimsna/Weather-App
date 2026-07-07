const apiKey = "4ea78e8d464c9276c339060b2480a70d";

const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";

let cities = document.querySelector(".city");
let temparature = document.querySelector(".temp");
let humidities = document.querySelector(".humidity");
let winds = document.querySelector(".wind");
let searchBox = document.querySelector(".search input");
let searchBtn = document.querySelector(".search button");
async function checkWeather(city) {
  const firstResponse = await fetch(apiUrl + `&q=${city}` + `&appid=${apiKey}`);
  const finalResponse = await firstResponse.json();
  console.log(finalResponse);

  cities.innerHTML = finalResponse.name;
  temparature.innerHTML = `${Math.round(finalResponse.main.temp)}°C `;
  humidities.innerHTML = `${finalResponse.main.humidity}%`;
  winds.innerHTML = `${finalResponse.wind.speed}km/h`;
}
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
