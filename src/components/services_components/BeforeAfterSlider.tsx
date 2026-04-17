import { useState } from 'react';

export default function BeforeAfterSlider() {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section className="py-32 bg-velour-black/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-velour-gold font-mono text-xs tracking-[0.3em] uppercase mb-4 block">Transformations</span>
          <h2 className="text-4xl md:text-6xl font-serif text-velour-cream">The Velour <span className="italic">Effect</span></h2>
        </div>

        <div className="max-w-4xl mx-auto relative aspect-video rounded-3xl overflow-hidden shadow-2xl group">
          {/* After Image */}
          <img 
            src="https://images.unsplash.com/photo-1620331126064-8189b71333b2?auto=format&fit=crop&q=80&w=1200" 
            alt="After" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          {/* Before Image */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1200" 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Slider Control */}
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPos} 
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />
          
          <div 
            className="absolute top-0 bottom-0 w-1 bg-velour-gold z-10 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-velour-gold rounded-full flex items-center justify-center shadow-xl">
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-velour-black/30 rounded-full" />
                <div className="w-1 h-4 bg-velour-black/30 rounded-full" />
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 bg-velour-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest text-velour-cream pointer-events-none">
            Before
          </div>
          <div className="absolute bottom-6 right-6 bg-velour-gold px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest text-velour-black pointer-events-none">
            After
          </div>
        </div>
      </div>
    </section>
  );
}
