import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const useDiscordStatus = () => {
  const [status, setStatus] = useState("unknown");

  useEffect(() => {
    const endpoint = import.meta.env.VITE_STATUS_SOCKET_URL;
    if (!endpoint) return undefined;
    const socket = io(endpoint);

    socket.on("discord-status", (newStatus) => {
      setStatus(newStatus?.toLowerCase() || "unknown");
    });

    return () => socket.disconnect();
  }, []);

  return status;
};

export default useDiscordStatus;
