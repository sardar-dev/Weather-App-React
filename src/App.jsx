import { useState } from "react";
import axios from "axios";
function App() {
  const [weatherData, setWeatherData] = useState(null);

  async function checkWeather(e) {
    e.preventDefault();

    let city = e.target.children[0].value;
    setWeatherData(city);
    let response = await axios(
      `https://api.weatherapi.com/v1/current.json?key=60e0a3d2f152486e950213038260606&q=${city}`,
    );
    
    setWeatherData(response.data);
  }
  return (
    <>
    <div className="flex items-center justify-center  "> 
      <h1 className="bg-blue-500 w-100 items-center justify-center  text-white p-1 m-2 rounded flex text-center"> Weather App </h1>
</div>
      <form onSubmit={checkWeather}>
        <input type="text" className=" p-1 border text-amber-600 rounded" />
        <button type="submit">Check Weather </button>
        <img
          src={`https:${weatherData?.current?.condition?.icon}`}
          alt={weatherData?.current?.condition?.text}
          width="64"/>

<div className=""> 
        <p> 🌡️ Temp c : {weatherData?.current?.temp_c} </p>
        <p> 🌡️ Temp f : {weatherData?.current?.temp_f} </p>
        <p> ☁️ Condition : {weatherData?.current?.condition?.text} </p>
        <p> 💨 Wind Speed : {weatherData?.current?.wind_kph} </p>
        <p> 💧 Humidity : {weatherData?.current?.humidity} </p>
        <p> 🗺️ Province : {weatherData?.location?.region} </p>
        <p> 🏙️ Country : {weatherData?.location?.country} </p>
        <p> 🕒 Time Zone : {weatherData?.location?.tz_id} </p>
     </div>
      </form>
    </>
  );
}

export default App;
