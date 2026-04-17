export default function MarqueeTicker() {
  return (
    <div className="relative z-20 bg-velour-black py-[15px] overflow-hidden border-y border-velour-cream/10">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex gap-10 font-mono text-[12px] uppercase tracking-[2px] text-velour-blush/80 mx-5">
            <span>• HAIR</span><span>• COLOR</span><span>• EXTENSIONS</span><span>• NAILS</span><span>• FACIALS</span><span>• WAXING</span><span>• BRIDAL</span><span>• BALAYAGE</span>
          </div>
        ))}
      </div>
    </div>
  );
}
