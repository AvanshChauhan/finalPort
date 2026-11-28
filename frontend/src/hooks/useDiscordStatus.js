import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const useDiscordStatus = () => {
  const [status, setStatus] = useState("unknown");

  useEffect(() => {
    const socket = io("http://localhost:3001");

    socket.on("discord-status", (newStatus) => {
      setStatus(newStatus?.toLowerCase() || "unknown");
    });

    return () => socket.disconnect();
  }, []);

  return status;
};

export default useDiscordStatus;