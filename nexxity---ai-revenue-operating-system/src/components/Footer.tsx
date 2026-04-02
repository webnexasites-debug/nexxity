import { Linkedin, Twitter, Github, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.ibb.co/4wx9gD05/image.png" 
              alt="Nexxity Logo" 
              className="h-8 w-auto"
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-bold tracking-tighter font-display uppercase">NEXXITY AI</span>
          </div>
          <p className="text-secondary-text text-xs font-bold uppercase tracking-widest leading-relaxed">
            The Revenue Operating System for the Modern Enterprise. 
            <br />
            <span className="text-white italic mt-2 block">"WE DON'T SELL TOOLS. WE DELIVER OUTCOMES."</span>
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-white/50">NAVIGATION</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map(link => (
              <li key={link.label}>
                <Link to={link.href} className="text-secondary-text hover:text-accent transition-colors text-[10px] font-bold uppercase tracking-widest">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-white/50">CONNECT</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-secondary-text text-[10px] font-bold uppercase tracking-widest">
              <Mail size={14} className="text-accent" />
              HELLO@NEXXITY.AI
            </li>
            <li className="flex items-center gap-3 text-secondary-text text-[10px] font-bold uppercase tracking-widest">
              <MapPin size={14} className="text-accent" />
              MUMBAI | INDIA
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-white/30 uppercase tracking-widest">
        <p>© 2026 NEXXITY AI. ALL RIGHTS RESERVED.</p>
        <p>BUILT FOR THE FUTURE OF BUSINESS.</p>
      </div>
    </footer>
  );
}
