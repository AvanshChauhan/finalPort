const configuredEndpoint = import.meta.env.VITE_STATUS_SOCKET_URL?.trim();

export const statusSocketUrl = configuredEndpoint || (
  import.meta.env.DEV ? "http://localhost:3001" : ""
);
