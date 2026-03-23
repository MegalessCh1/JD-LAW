interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = '', light = false }: LogoProps) {
  return (
    <a href="#home" className={`flex items-center gap-3 group ${className}`}>
      {/* Monogram Icon */}
      <div className={`relative flex items-center justify-center w-11 h-11 rounded-sm shadow-sm transition-all duration-300 overflow-hidden shrink-0
        ${light ? 'bg-white/10 group-hover:bg-white/20 border border-white/20' : 'bg-[#0a0f1c] group-hover:bg-[#1a233a] border border-[#0a0f1c]/20'}`}
      >
        {/* Subtle background pattern/gradient */}
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/40 to-transparent"></div>
        <span className="relative z-10 font-serif font-bold text-2xl tracking-tighter text-white pr-0.5">
          JD
        </span>
      </div>
      
      {/* Text Mark */}
      <div className="flex flex-col justify-center">
        <span className={`font-serif font-medium text-lg md:text-xl tracking-wide leading-tight whitespace-nowrap ${light ? 'text-white' : 'text-[#0a0f1c]'}`}>
          DAVIDSON
        </span>
        <span className={`font-sans text-[0.65rem] md:text-xs tracking-[0.2em] uppercase font-medium whitespace-nowrap ${light ? 'text-[#c5a059]' : 'text-[#c5a059]'}`}>
          Immigration Law
        </span>
      </div>
    </a>
  );
}
