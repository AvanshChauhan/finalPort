import { createContext } from "react";

const initialPresence = {
  status: import.meta.env.VITE_STATUS_SOCKET_URL || import.meta.env.DEV ? "connecting" : "offline",
  track: null,
  connected: false,
};

export const PresenceContext = createContext(initialPresence);
