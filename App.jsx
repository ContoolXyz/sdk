import { useEffect, useState } from "react";
import { socket } from "./socket";

function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    socket.on("walletActivity", (data) => {
      setEvents((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("walletActivity");
    };
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>CONTOOL - Real-Time Wallet Monitor</h1>

      {events.length === 0 && <p>No activity detected yet...</p>}

      {events.map((event, index) => (
        <div
          key={index}
          style={{
            marginBottom: "15px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <p><strong>Hash:</strong> {event.hash}</p>
          <p><strong>From:</strong> {event.from}</p>
          <p><strong>To:</strong> {event.to}</p>
          <p><strong>Value:</strong> {event.value} ETH</p>
          <p><strong>Block:</strong> {event.blockNumber}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
