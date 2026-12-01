const Info = () => {
  return (
    <div
      className="w-[260px] rounded-xl border border-[#21b858]/30
      bg-[#101010] p-4 shadow-[0_0_25px_rgba(167,139,250,0.12)]"
    >
      <h3 className="text-sm font-semibold text-white mb-3">
        Discord Presence
      </h3>

      <p className="text-xs text-gray-400 leading-relaxed mb-3">
        This indicator reflects my live presence, synchronised
        through a Discord bot connected to my account.
      </p>

      <div className="space-y-2 text-xs">
        <p className="text-green-400">● ONLINE — Currently active.</p>
        <p className="text-yellow-400">● IDLE — Away or inactive.</p>
        <p className="text-red-400">
          ● DO NOT DISTURB — DND mode enabled.
        </p>
        <p className="text-gray-400">
          ● OFFLINE — Offline or appearing offline.
        </p>
      </div>
    </div>
  );
};

export default Info;
