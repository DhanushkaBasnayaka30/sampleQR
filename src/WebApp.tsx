import { useEffect, useState } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

const uniqueId = localStorage.getItem("uniqueId") || (() => {
  const id = crypto.randomUUID();
  localStorage.setItem("uniqueId", id);
  return id;
})();

const WebApp = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false); // loading state
  const [stompClient, setStompClient] = useState<Client | null>(null);

  console.log(stompClient);
  useEffect(() => {
    const socket = new SockJS("https://websocket-service-v1-0-950677224988.asia-southeast1.run.app/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      debug: (str) => console.log("[STOMP DEBUG]", str),
      onConnect: () => {
        console.log("✅ Web connected");
        client.subscribe("/topic/messages", (message) => {
          try {
            const data = JSON.parse(message.body);
            if (data.id === uniqueId) {
              if (data.status === "avatar_started") {
                setIsLoading(true);
                setMessages((prev) => [...prev, "Avatar creation started..."]);
              } else if (data.status === "avatar_created") {
                setIsLoading(false);
                setMessages((prev) => [...prev, "Avatar created successfully!"]);
              }
            }
          } catch {
            console.log("Received non-JSON or unrelated message:", message.body);
          }
        });
      },
      onStompError: (frame) => {
        console.error("Broker error:", frame.headers["message"]);
        console.error("Details:", frame.body);
      },
    });

    client.activate();
    setStompClient(client);

    return () => {
      client.deactivate();
    };
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>Web Avatar Status</h2>
      <p><strong>Your unique ID:</strong> {uniqueId}</p>

      {isLoading && <p style={{ color: "blue" }}>Loading... Avatar is being created.</p>}

      <h4>Status Updates:</h4>
      <ul>
        {messages.length === 0 && <li>No avatar updates yet.</li>}
        {messages.map((msg, idx) => (
          <li key={idx}>{msg}</li>
        ))}
      </ul>
    </div>
  );
};

export default WebApp;
