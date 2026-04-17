import { Award, Sparkles, Heart } from 'lucide-react';

export default function CultureSection() {
  return (
    <section className="py-32 bg-velour-black/50 border-y border-velour-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { icon: Award, title: 'Unmatched Skill', text: 'Our artists undergo continuous training at global fashion capitals to bring you the latest techniques.' },
            { icon: Sparkles, title: 'Boundless Creativity', text: 'We view every client as a unique canvas, crafting personalized looks that push the boundaries of beauty.' },
            { icon: Heart, title: 'Genuine Care', text: 'Beyond the artistry, we pride ourselves on creating a warm, inclusive space where you feel truly seen.' }
          ].map((item, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-velour-gold/30 flex items-center justify-center text-velour-gold mb-8">
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-serif text-velour-cream mb-4">{item.title}</h3>
              <p className="text-velour-cream/60 text-sm leading-relaxed italic">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
