import { useEffect, useState } from "react";
import "./App.css";

function MoodWeather() {
  const [mood, setMood] = useState("Happy");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (mood === "Happy") {
      setMessage("The weather is bright and I am feeling happy! ☀️");
    } else if (mood === "Sad") {
      setMessage("It feels like a rainy day today. 🌧️");
    } else if (mood === "Excited") {
      setMessage("It is a beautiful day and I am feeling excited! 🌈");
    }
  }, [mood]);

  return (
    <div className="App-header">
      <h1>My Mood Weather Widget</h1>

      <label>Select your mood: </label>

      <select
        value={mood}
        onChange={(event) => setMood(event.target.value)}
      >
        <option value="Happy">Happy</option>
        <option value="Sad">Sad</option>
        <option value="Excited">Excited</option>
      </select>

      <h2>{mood}</h2>
      <p>{message}</p>
    </div>
  );
}

export default MoodWeather;