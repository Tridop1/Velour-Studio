import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080707] py-[20px] px-[60px] flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
      <div className="text-[10px] text-velour-cream/40 uppercase tracking-[1px]">
        822 Lexington Avenue, New York • 212-555-0198
      </div>
      
      <div className="flex gap-8">
        <a href="#" className="font-serif italic text-velour-gold text-[14px] hover:text-velour-cream transition-colors">Instagram</a>
        <a href="#" className="font-serif italic text-velour-gold text-[14px] hover:text-velour-cream transition-colors">TikTok</a>
      </div>

      <div className="text-[10px] text-velour-cream/20 uppercase tracking-[1px]">
        © {new Date().getFullYear()} Velour Studio
      </div>
    </footer>
  );
}
