
import Status from "./Status";
import useDiscordStatus from "../hooks/useDiscordStatus";

const Navbar = () => {
  const status = useDiscordStatus();

  const links = [
    { number: "01", name: "About", href: "#about" },
    { number: "02", name: "Stack", href: "#stack" },
    { number: "03", name: "Projects", href: "#projects" },
    { number: "04", name: "Connect", href: "#contact" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#080808]/80 px-4 py-4 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4">
      {/* Left Part */}
      <div className="flex items-center gap-3">
        <h4 className="text-[#A78BFA] text-2xl font-bold">Λ</h4>

        <a
          href="#about"
          className="text-white text-sm cursor-pointer whitespace-nowrap
          hover:text-[#A78BFA]
          hover:drop-shadow-[0_0_10px_#A78BFA]
          transition-all duration-300"
        >
          AVANSH.SINGH
        </a>

        <span className="hidden h-4 w-1.5 bg-[#A78BFA] animate-glow-pulse md:block" />
      </div>

      {/* Middle Part */}
      <div className="hidden items-center gap-6 lg:flex xl:gap-8">
        {links.map((link) => (
          <a
            key={link.number}
            href={link.href}
            className="text-gray-400
              hover:text-[#A78BFA]
              transition-colors duration-300"
          >
            <span className="text-[#A78BFA] mr-1">
              {link.number}
            </span>
            {link.name}
          </a>
        ))}
      </div>

      {/* Right Part */}
      <div className="flex items-center gap-3">

        {/* Available for work */}
        <div className="hidden items-center gap-2 border border-[#A78BFA]/30 rounded-full px-3 py-1.5 hover:border-[#A78BFA] transition-colors duration-300 sm:flex">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-glow-pulse shrink-0" />

          <p className="text-gray-400 text-xs whitespace-nowrap">
            Available for work
          </p>
        </div>

        {/* Discord live status */}
        <Status status={status} />

      </div>
      </div>
    </nav>
  );
};

export default Navbar;
