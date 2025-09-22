import "./App.css";

function App() {
  return (
    <div className="Size">
      <div className="Header">
        <h1>Weather Now </h1>
        <div className="Unit">Units</div>
      </div>
      <h2>How's the sky looking today?</h2>
      <div className="Search">
        <input type="text" placeholder="Search for a place......" />
        <button>Search</button>
      </div>
      <div className="Container">
        <div className="MiniContainer">
          <div className="display">
            <div className="Country">
              Berlin, Germany
              <div className="deg"> 20°</div>
              <span className="Date">
              Tuesday, Aug 5, 2025
            </span>
            </div>
          </div>
          <div className="Boxes">
            <div className="FirstBox">
              <div className="Feels">
                Feels Likes
                <div className="Figure">18</div>   
              </div>
            </div>
            <div className="FirstBox">
              <div className="Feels">
                Humidity
                <div className="Figure">46%</div>   
              </div>
            </div>
            <div className="FirstBox">
              <div className="Feels">
                Wind
                <div className="Figure">14 km/h</div>   
              </div>
            </div>
            <div className="FirstBox">
              <div className="Feels">
                Precipitation
                <div className="Figure">0 mm</div>   
              </div>
            </div>
          </div>
          <h3>Daily Forecast</h3>
          <div className="DailyForecast">
                      <div className="First">
                        <div className="Days">
                          Tue
                        </div>
                        <div className="Num">
                          <span>20°</span>
                          <span>14°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Wed
                        </div>
                        <div className="Num">
                          <span>21°</span>
                          <span>15°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Thu
                        </div>
                        <div className="Num">
                          <span>24°</span>
                          <span>14°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Fri
                        </div>
                        <div className="Num">
                          <span>25°</span>
                          <span> 13°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Sat
                        </div>
                        <div className="Num">
                          <span>21°</span>
                          <span> 15°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Sun
                        </div>
                        <div className="Num">
                          <span>25°</span>
                          <span> 16°</span>
                        </div>
                      </div>
                      <div className="First">
                        <div className="Days">
                          Mon
                        </div>
                        <div className="Num">
                          <span>24°</span>
                          <span> 15°</span>
                        </div>
                      </div>
          </div>
        </div>
        <div className="SideBar">
          <div className="Hours">
              Hourly Forecast
              <div className="Tues">Tuesday</div>   
          </div>
          <div className="Hour1">
            <div className="Time">
            <span>3 PM</span>
            <span>20°</span>
            </div>
          </div>
           <div className="Hour1">
            <div className="Time">
            <span>4 PM</span>
            <span>20°</span>
            </div>
          </div>
           <div className="Hour1">
          <div className="Time">
            <span>5 PM</span>
            <span>20°</span>
          </div>
          </div>
           <div className="Hour1">
            <div className="Time">
            <span>6 PM</span>
            <span>19°</span>
          </div>
          </div>
           <div className="Hour1">
            <div className="Time">
            <span>7 PM</span>
            <span>18°</span>
          </div>
          </div>
           <div className="Hour1">
            <div className="Time">
            <span>8 PM</span>
            <span>18°</span>
          </div>
          </div>
           <div className="Hour1">
            <div className="Time">
            <span>9 PM</span>
            <span>17°</span>
          </div>
          </div>
           <div className="Hour1">
             <div className="Time">
            <span>10 PM</span>
            <span>17°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
