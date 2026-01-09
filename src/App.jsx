import Weather from "./components/Weather";
import "./index.css";
import "./weather.css";
import "./background.css";

function App() {
  return (
    <div id="app-root" className="app-container default-bg">
      <h1 className="app-title">🌦️ Weather App</h1>
      <Weather />
    </div>
  );
}

export default App;
