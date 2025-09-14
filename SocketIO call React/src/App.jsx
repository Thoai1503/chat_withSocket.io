import { useState } from "react";
import io from "socket.io-client";

import "./App.css";
import { useEffect } from "react";

function App() {
  const socket = io("localhost:3000");

  function connectSocket() {
    socket.on("connection", (socket) => {
      console.log(socket);
    });
    socket.on("message", (data) => {
      console.log(data);
    });
    socket.emit("message", "Hello there! I am Master Dev");
  }
  useEffect(() => {
    connectSocket();
  }, []);
  return (
    <>
      <h1>React Multiplayer</h1>
      <input />
    </>
  );
}

export default App;
