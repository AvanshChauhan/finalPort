
import Status from "./Status";
import { useState, useEffect, useCallback, useRef } from "react";
import { io } from "socket.io-client";
import GlitchAvatar from "./GlitchAvatar";

const avatarImages = {
  online: "/images/online.gif",
  idle: "/images/idle.gif",
  dnd: "/images/dnd.gif",
  offline: "/images/offline.gif",
  connecting: "/images/connecting.gif",
};

const statusHoverBorder = {
  online: "hover:border-[#23A55A]",
  idle: "hover:border-[#F0B232]",
  dnd: "hover:border-[#F23F43]",
  offline: "hover:border-gray-500",
  connecting: "hover:border-gray-500",
};

const statusGlow = {
  online: "hover:shadow-[0_0_12px_#23A55A40]",
  idle: "hover:shadow-[0_0_12px_#F0B23240]",
  dnd: "hover:shadow-[0_0_12px_#F23F4340]",
  offline: "hover:shadow-[0_0_8px_#9CA3AF30]",
  connecting: "",
};

const RightSide = () => {
  const endpoint = import.meta.env.VITE_STATUS_SOCKET_URL;
  const [status, setStatus] = useState(endpoint ? "connecting" : "offline");
  const [pendingStatus, setPendingStatus] = useState(null);
  const statusRef = useRef(status);

  useEffect(() => {
    if (!endpoint) return undefined;

    const socket = io(endpoint);

    socket.on("discord-status", (newStatus) => {
      const receivedStatus = newStatus?.toLowerCase() || "connecting";

      if (receivedStatus === statusRef.current) {
        setPendingStatus(null);
        return;
      }

      setPendingStatus(receivedStatus);
    });

    return () => socket.disconnect();
  }, [endpoint]);

  const completeStatusTransition = useCallback((nextStatus) => {
    statusRef.current = nextStatus;
    setStatus(nextStatus);
    setPendingStatus(null);
  }, []);

  const currentImage =
    avatarImages[status] || avatarImages.connecting;

  const currentBorder =
    statusHoverBorder[status] || statusHoverBorder.connecting;

  const currentGlow =
    statusGlow[status] || "";

  return (
    <section className="flex flex-col items-center gap-4">

      {/* Circular Avatar */}
      <div
        className={`h-[250px] w-[250px] rounded-full overflow-hidden
        border-2 border-white/20
        ${currentBorder}
        ${currentGlow}
        transition-all duration-500`}
      >
        <GlitchAvatar
          key={currentImage}
          src={currentImage}
          status={status}
          nextStatus={pendingStatus}
          onTransitionComplete={completeStatusTransition}
        />
      </div>

      {/* Status */}
      <div
        className={`border border-white/20 ${currentBorder}
        rounded-2xl p-1.5 px-4 ${currentGlow}
        transition-all duration-500`}
      >
        <Status status={status} />
      </div>

    </section>
  );
};

export default RightSide;
