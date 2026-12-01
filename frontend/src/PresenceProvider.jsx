import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { statusSocketUrl } from "./statusSocket";
import { PresenceContext } from "./presenceContext";

export const PresenceProvider = ({ children }) => {
  const [presence, setPresence] = useState(() => ({
    status: statusSocketUrl ? "connecting" : "offline",
    track: null,
    connected: false,
  }));

  useEffect(() => {
    if (!statusSocketUrl) return undefined;

    const socket = io(statusSocketUrl, { reconnection: true });
    const markConnected = () => {
      setPresence((current) => ({ ...current, connected: true }));
    };
    const markDisconnected = () => {
      setPresence((current) => ({ ...current, status: "offline", connected: false }));
    };
    const updateStatus = (value) => {
      const nextStatus = typeof value === "string" ? value.toLowerCase() : "unknown";
      setPresence((current) => ({ ...current, status: nextStatus }));
    };
    const updateTrack = (track) => {
      setPresence((current) => ({ ...current, track: track || null }));
    };

    socket.on("connect", markConnected);
    socket.on("disconnect", markDisconnected);
    socket.on("connect_error", markDisconnected);
    socket.on("discord-status", updateStatus);
    socket.on("currently-listening", updateTrack);

    return () => {
      socket.off("connect", markConnected);
      socket.off("disconnect", markDisconnected);
      socket.off("connect_error", markDisconnected);
      socket.off("discord-status", updateStatus);
      socket.off("currently-listening", updateTrack);
      socket.disconnect();
    };
  }, []);

  return (
    <PresenceContext.Provider value={presence}>
      {children}
    </PresenceContext.Provider>
  );
};
