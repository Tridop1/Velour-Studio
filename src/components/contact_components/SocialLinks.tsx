import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function SocialLinks() {
  return (
    <section className="py-24 bg-velour-gold">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <h2 className="text-4xl font-serif text-velour-black mb-12">Connect with <span className="italic">Velour</span></h2>
        <div className="flex gap-8">
          {[
            { icon: Instagram, label: 'Instagram' },
            { icon: Facebook, label: 'Facebook' },
            { icon: Twitter, label: 'Twitter' }
          ].map((social) => (
            <a 
              key={social.label} 
              href="#" 
              className="flex flex-col items-center gap-3 group"
            >
              <div className="w-20 h-20 rounded-full border-2 border-velour-black/20 flex items-center justify-center text-velour-black group-hover:bg-velour-black group-hover:text-velour-gold transition-all duration-500">
                <social.icon size={32} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-velour-black font-bold">{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
