import React, { useEffect, useState } from "react";
import { database } from "../../firebase";
import { ref, onValue } from "firebase/database";
import "./dashboard.css";

const Dashboard = () => {
  const [sensorData, setSensorData] = useState({
    Temperature: 0,
    Humidity: 0,
    Gas: 0,
  });

  useEffect(() => {
    const sensorRef = ref(database, "sensorData");

    onValue(sensorRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setSensorData(data);
      }
    });
  }, []);

  return (
    <div className="dashboard">
      <h1>🏭 Smart Industry Monitoring System</h1>

      <div className="cards">

        <div className="card temperature">
          <div className="icon">🌡️</div>
          <h2>Temperature</h2>
          <h3>{sensorData.Temperature} °C</h3>
        </div>

        <div className="card humidity">
          <div className="icon">💧</div>
          <h2>Humidity</h2>
          <h3>{sensorData.Humidity} %</h3>
        </div>

        <div className="card gas">
          <div className="icon">💨</div>
          <h2>Gas Level</h2>
          <h3>{sensorData.Gas}</h3>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;