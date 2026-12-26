import { Volume2, VolumeX } from "lucide-react";

export const MusicButton = ({ muted, onToggle }: { muted: boolean; onToggle: () => void }) => {
  return (
    <button
      onClick={onToggle}
      aria-label={muted ? "Activar sonido" : "Silenciar"}
      className="fixed text-[#FAF6F2] backdrop-blur-sm bg-[#5B2D39]/95 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(91,45,57,0.22)_0px_10px_15px_-3px,rgba(91,45,57,0.14)_0px_4px_6px_-4px] caret-transparent flex items-center justify-center outline-[3px] text-center z-50 p-3 rounded-full right-6 bottom-6 hover:bg-[#6E3A48] transition-colors"
    >
      {muted ? <VolumeX size={20} strokeWidth={1.75} /> : <Volume2 size={20} strokeWidth={1.75} />}
    </button>
  );
};
