
// var allCountryWeather=[];

// var myRequest = new XMLHttpRequest();
async function getApi(city = "cairo") {
   var response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=4cca34d3ed6b4b17aab173902251109&q=${city}&days=3`
   );
   var data = await response.json();
   let dateObj = new Date(data.location.localtime);
   console.log(data);
   
   return {
      temp: data.current.temp_c,
      weather: data.current.condition.text,
      wind: data.current.wind_kph,
      humidity: data.current.humidity,
      compass: data.current.wind_dir,
      country: data.location.country,
      city: data.location.name,      
      date: {                        
         day: dateObj.toLocaleString("en-US", { weekday: "long" }),
         full: dateObj.getDate() + dateObj.toLocaleString("en-US", { month: "long" })
      },
      icon: data.current.condition.icon,
      forecast: data.forecast.forecastday.map(day => ({
         date: day.date,
         maxTemp: day.day.maxtemp_c,
         minTemp: day.day.mintemp_c,
         condition: day.day.condition.text,
         icon: day.day.condition.icon
      }))
   };
}


var day = document.querySelectorAll(".day");
var date = document.querySelectorAll(".date");
var temp = document.querySelectorAll(".temp");
var tempMax = document.querySelectorAll(".temp-max-card-2");
var tempMin = document.querySelectorAll(".temp-min-card-2");
var weather = document.querySelectorAll(".weather");
var humidity = document.querySelector(".wind");
var wind = document.querySelector(".humidity");
var compass = document.querySelector(".compass");
var searchInput = document.getElementById("search-input");
var searchBtn = document.getElementById("search-btn");
var country = document.querySelector(".country")
var icon = document.querySelectorAll(".icon");



let lastCity = "cairo"; // الافتراضي عند تحميل الصفحة

async function showData(cityName) {
   if (!cityName || cityName.trim() === "") {
      cityName = lastCity; // لو فاضي رجع آخر مدينة
   } else {
      lastCity = cityName.trim(); // حدّث آخر مدينة
   }

   let info = await getApi(cityName);

   document.querySelector(".temp").innerHTML = info.temp + "<sup>o</sup>C";
   country.innerHTML = info.city + ", " + info.country;
   humidity.firstElementChild.nextElementSibling.innerHTML = info.humidity + "%";
   wind.firstElementChild.nextElementSibling.innerHTML = info.wind + " km/h";
   compass.firstElementChild.nextElementSibling.innerHTML = info.compass;

   // اليوم الحالي
   day[0].innerHTML = info.date.day;
   date[0].innerHTML = info.date.full;
   weather[0].innerHTML = info.weather;
   icon[0].src = info.icon;


   // باقي الأيام (اليوم 2 و 3)
   for (let i = 1; i < info.forecast.length; i++) {
      let forecastDate = new Date(info.forecast[i].date);

      day[i].innerHTML = forecastDate.toLocaleString("en-US", { weekday: "long" });
      tempMax[i-1].innerHTML = info.forecast[i].maxTemp + "<sup>o</sup>C";
      tempMin[i-1].innerHTML = info.forecast[i].minTemp + "<sup>o</sup>C";
      weather[i].innerHTML = info.forecast[i].condition;
      icon[i].src = info.forecast[i].icon;
   }
}

// عند تحميل الصفحة أول مرة
window.addEventListener("load", () => {
   showData("cairo");
});

// عند الكتابة في البحث
searchInput.addEventListener("keyup", () => {
   showData(searchInput.value);
});
searchBtn.addEventListener("click", () => {
   showData(searchInput.value);
});


  function clearInput(event) {
    event.preventDefault(); // يمنع الفورم من الـ refresh
    var allInputs = document.querySelectorAll('.form-control');
    allInputs.forEach(element => {
      element.value = '';
    });
  }