const weatherData = {
  hanoi: { city: "Hà Nội", temp: 28, weather: "Nắng", humidity: 65 },
  hcm: { city: "TP.HCM", temp: 32, weather: "Có mây", humidity: 78 },
  danang: { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82 },
};

function Weather() {
  const [weather, setWeather] = React.useState("hanoi");
  const [reading, setReading] = React.useState({
    temp: weatherData.hanoi.temp,
    humidity: weatherData.hanoi.humidity,
  });

  function getIcon(weather) {
    if (weather === "Nắng") {
      return "☀️";
    } else if (weather === "Có mây") {
      return "🌤️";
    } else if (weather === "Mưa nhẹ") {
      return "🌧️";
    }
  }

  function handleChangeCity(e) {
    const city = e.target.value;
    setWeather(city);
    const base = weatherData[city];
    setReading({ temp: base.temp, humidity: base.humidity });
  }

  const rand = () => Math.floor(Math.random() * 11) - 5;

  function refresh() {
    setReading((prev) => ({
      temp: prev.temp + rand(),
      humidity: prev.humidity + rand(),
    }));
  }

  return (
    <>
      {/* Về Trang Chủ */}
      <div className="back-to-home">
        <a href="../index.html">
          <h1>Về Trang Chủ</h1>
        </a>
      </div>
      <article className="card">
        <div className="controls">
          <select value={weather} onChange={handleChangeCity}>
            <option value="hanoi">Hà Nội</option>
            <option value="hcm">TP.HCM</option>
            <option value="danang">Đà Nẵng</option>
          </select>
          <button type="button" onClick={refresh}>
            Làm mới
          </button>
        </div>

        <div className="city">
          <span className="icon">{getIcon(weatherData[weather].weather)}</span>
          <span className="name">{weatherData[weather].city}</span>
        </div>

        <ul className="stats">
          <li>
            Nhiệt độ: <strong>{reading.temp}°C</strong>
          </li>
          <li>
            Độ ẩm: <strong>{reading.humidity}%</strong>
          </li>
          <li>
            Tình trạng: <strong>{weatherData[weather].weather}</strong>
          </li>
        </ul>
      </article>
    </>
  );
}

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(<Weather />);
