function App() {
  function getWeather() {
    let city = document.getElementById("city").value
    

    let API_KEY = "2b5c6fc0d7a71dd342dc41596e1a79d5"

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(data => {
       

        document.getElementById("cityName").innerText = data.name
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°"
        document.getElementById("humidity").innerText = data.main.humidity + "%"
        document.getElementById("wind").innerText =  Math.round((data.wind.speed * 3.6)) + " km/h"
        document.getElementById("feels").innerText =  Math.round(data.main.feels_like) + "°"




      })
  }

  return (
    <div className="app">
      <div className="txtbox1">
        <h3 className="txt1">Weather Now</h3>
        <h1 className="txt2">How's the sky looking today?</h1>
      </div>

      <div className="search">
        <input id="city" placeholder="Search for a place..."/>
        <button onClick={getWeather}>Search</button>
      </div>

      <div className="cube1">

        <div className="weather">
          <h2 id="cityName">---</h2>
          <p>{Date()}</p>

          <h1 id="temp">--°</h1>
        </div> 

      </div>

      <div className="details">

          <div className="box" id="box1">
            <p>Humidity</p>
            <h3 id="humidity">--%</h3>
          </div>

          <div className="box" id="box2">
            <p>Wind</p>
            <h3 id="wind">-- km/h</h3>
          </div>

          <div className="box" id="box3">
            <p>Feels Like</p>
            <h3 id="feels">--°</h3>
          </div>

          <div className="box" id="box4">
            <p>Precipitation</p>
            <h3 id="precip">-- mm</h3>
          </div>

        </div>
        
        <div className="diverman">
          <p className="dp1">Hourly forecast</p>
          
          <div class="divs">
            <img src="/icons/icon-rain.webp" alt="" />
            <p>3 PM - 18°C</p>
            </div>
          <div class="divs">
            <img src="/icons/icon-partly-cloudy.webp" alt="" />
            <p>4 PM - 21°C</p>
            </div>
          <div class="divs">
            <img src="/icons/icon-fog.webp" alt="" />
            <p>5 PM - 20°C</p>
          </div>
          <div class="divs">
            <img src="/icons/icon-rain.webp" alt="" />
            <p>6 PM - 19°C</p></div>
          <div class="divs">
            <img src="/icons/icon-drizzle.webp" alt="" />
            <p>7 PM - 17°C</p></div>
          <div class="divs">
            <img src="/icons/icon-sunny.webp" alt="" />
            <p>8 PM - 16°C</p></div>
          <div class="divs">
            <img src="/icons/icon-sunny.webp" alt="" />
            <p>9 PM - 15°C</p></div>
          <div class="divs">
            <img src="/icons/icon-snow.webp" alt="" />
            <p>10 PM - 14°C</p></div>

        </div>
        <p className="lone_wolf">Daily forecast</p>
        <div className="di7man">
          <div className="d1">
           <img src="/icons/icon-rain.webp" />

            <p className="p1">Tue</p>
            <p className="p2">15°</p>
            
          </div>
          <div className="d2">
            <img src="/icons/icon-drizzle.webp" alt="" />
            <p className="p1">Wed</p>
            
            <p className="p2">17°</p>
            
          </div>
          <div className="d3">
            <img src="/icons/icon-fog.webp" alt="" />
            <p className="p1">Thu</p>
            <p className="p2">6°</p>
            
          </div>
          <div className="d4">
            <img src="/icons/icon-partly-cloudy.webp" alt="" />
            <p className="p1">Fri</p>
            <p className="p2">7°</p>
            
          </div>
          <div className="d5">
            <img src="/icons/icon-rain.webp" alt="" />
            <p className="p1">Sat</p>
            <p className="p2">10°</p>
           
          </div>
          <div className="d6">
            <img src="/icons/icon-sunny.webp" alt="" />
            <p className="p1">Sun</p>
            <p className="p2">17°</p>
            
          </div>
          <div className="d7">
            <img src="/icons/icon-overcast.webp" alt="" />
            <p className="p1">Mon</p>
            <p className="p2">20°</p>
            
          </div>
        </div>
    </div>
  )
}

export default App