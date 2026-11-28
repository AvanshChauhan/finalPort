import Info from "./Info";

const Status = ({ status }) => {
  const statusConfiguration = {
    online: {
      label: "ONLINE",
      color: "bg-green-500",
      glow: "shadow-[0_0_10px_#23A55A]",
    },
    idle: {
      label: "IDLE",
      color: "bg-yellow-500",
      glow: "shadow-[0_0_10px_#F0B232]",
    },
    dnd: {
      label: "DO NOT DISTURB",
      color: "bg-red-500",
      glow: "shadow-[0_0_10px_#F23F43]",
    },
    offline: {
      label: "OFFLINE",
      color: "bg-gray-500",
      glow: "",
    },
    unknown: {
      label: "CONNECTING",
      color: "bg-gray-500",
      glow: "",
    },
  };

  const current =
    statusConfiguration[status] || statusConfiguration.unknown;

  return (
    <div className="relative group">
      <div className="flex items-center gap-2 cursor-pointer">
        <span
          className={`h-2 w-2 rounded-full animate-glow-pulse ${current.color} ${current.glow}`}
        />
        <span className="text-xs text-gray-400 tracking-widest">
          {current.label}
        </span>
      </div>

      <div className="absolute right-0 top-full z-50 hidden pt-3 group-hover:block">
        <Info />
      </div>
    </div>
  );
};

export default Status;