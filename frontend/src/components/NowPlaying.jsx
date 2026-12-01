
import usePresence from "../hooks/usePresence";

const NowPlaying = () => {
  const { connected, track } = usePresence();

  const trackUrl = track?.trackId && /^[A-Za-z0-9]{10,30}$/.test(track.trackId)
    ? `https://open.spotify.com/track/${track.trackId}`
    : null;

  return (
    <section aria-labelledby="music-service-title" className="rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#21b858]/30 font-mono text-sm text-[#21b858]">&#9835;</span>
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#21b858]">LIVE INTEGRATION</p>
          <h3 id="music-service-title" className="mt-1 text-sm font-semibold text-white">How the music service works</h3>
          <p className="mt-2 max-w-xl text-xs leading-5 text-gray-400">
            A Discord bot reads my Spotify listening activity and sends track updates to this page over a live Socket.IO connection. Select a track to open it on Spotify.
          </p>
        </div>
      </div>

      <div className="mt-4 flex min-h-16 items-center gap-3 rounded-lg border border-white/[0.06] bg-black/20 p-3">
        {connected && track?.albumArt && (
          <img src={track.albumArt} alt="" className="h-12 w-12 shrink-0 rounded-md object-cover" />
        )}
        <div className="min-w-0 flex-1">
          {connected && track ? (
            <>
              {trackUrl ? (
                <a href={trackUrl} target="_blank" rel="noopener noreferrer"
                  className="block truncate text-sm font-semibold text-white hover:text-[#21b858] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21b858]"
                  aria-label={`Listen to ${track.song} on Spotify`}>
                  {track.song}
                </a>
              ) : (
                <p className="truncate text-sm font-semibold text-white">{track.song}</p>
              )}
              <p className="truncate text-xs text-gray-400">{track.artist}</p>
            </>
          ) : (
            <p className="text-sm text-gray-400">
              {connected ? "Nothing is playing right now." : "Live music status is currently unavailable."}
            </p>
          )}
          <p className="mt-1 font-mono text-[10px] tracking-wider text-[#21b858]">
            {connected && track ? "NOW PLAYING ON SPOTIFY" : connected ? "DISCORD CONNECTED" : "SERVICE DISCONNECTED"}
          </p>
        </div>
        {connected && track && (
          <span aria-hidden="true" className="font-mono text-lg text-[#21b858]">&#9835;</span>
        )}
      </div>
    </section>
  );
};

export default NowPlaying;
