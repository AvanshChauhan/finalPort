
import Status from "./Status";
import GlitchAvatar from "./GlitchAvatar";
import usePresence from "../hooks/usePresence";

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
  const { status } = usePresence();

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
          nextStatus={null}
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
