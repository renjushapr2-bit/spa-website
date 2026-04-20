import { useState, useEffect } from "react";
import axios from "axios";

function Weather() {
  const [city, setCity] = useState("");
  const [debouncedCity, setDebouncedCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "e5a8b8310dd9fcaec1549885d5257f0d";

  // 🔥 Debounce (wait before API call)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(city);
    }, 500);

    return () => clearTimeout(timer);
  }, [city]);

  // 🌐 API call
  useEffect(() => {
    if (!debouncedCity) return;

    setLoading(true);
    setError("");

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${debouncedCity}&appid=${API_KEY}&units=metric`
      )
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("City not found ❌");
        setLoading(false);
      });
  }, [debouncedCity]);

  return (
    <div style={styles.container}>
      <h2>Check Weather 🌤️</h2>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={styles.input}
      />

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Data */}
      {data && (
        <div style={styles.card}>
          <h3>{data.name}</h3>
          <p>🌡 Temp: {data.main.temp}°C</p>
          <p>🌥 Condition: {data.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginBottom: "20px",
  },
  card: {
    marginTop: "20px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
};

export default Weather;