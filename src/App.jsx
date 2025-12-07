

import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("Batumi");
  const [data, setData] = useState([]);
  const [image, setImage] = useState("");

  async function GetWeather() {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const data = await response.json();
    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    const weather = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const weatherData = await weather.json();
    setData(weatherData);
    if (weatherData?.current_weather?.weathercode === 0) {
      setImage("./ClearSky.png")
    } else if (weatherData?.current_weather?.weathercode === 1){
      setImage("./Cloudy.png")
    }else {
      setImage("./available.png")
    }
    
  }

  useEffect(() => {
    GetWeather();
  }, []);

  console.log(data);
  return (
    <main>
      <div className="leftSide">
        <input
          onChange={(event) => setCity(event.target.value)}
          className="wheatherInput"
          placeholder="Search city..."
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              GetWeather();
            }
          }}
        />

        <>
          <img src={image} className="mainImage" />
          <span className="temp">{data?.current_weather?.temperature}°C</span>

          <div className="infoDiv">
           <span className="day">{data?.current_weather?.is_day === 0 ? "Night" : "Day"}</span>
          <div className="windDiv">
            <img src="wind.png"/>
             <span className="wind">
              {data?.current_weather?.windspeed} km/h</span>
          </div>
          </div>
        </>
      </div>
    </main>
  );
}

export default App;