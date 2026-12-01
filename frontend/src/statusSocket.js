const configuredEndpoint = import.meta.env.VITE_STATUS_SOCKET_URL?.trim();

export const statusSocketUrl = configuredEndpoint || (
  "https://finalport-j93t.onrender.com"
);
