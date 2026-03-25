import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center">
              <img 
                src="/logo.png" 
                alt="KodraTek Logo" 
                className="h-16 md:h-24 w-auto object-contain max-w-[250px]"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering businesses with innovative IT solutions, from custom software development to agentic AI tools and smart agriculture systems.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange transition-colors text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange transition-colors text-white">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange transition-colors text-white">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-orange transition-colors text-white">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="hover:text-brand-orange transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors text-sm">Our Services</Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-brand-orange transition-colors text-sm">Solutions & Products</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-orange transition-colors text-sm">Contact Us</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-brand-orange transition-colors text-sm">Careers</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/services/ai-solutions" className="hover:text-brand-orange transition-colors text-sm">AI Solutions</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors text-sm">Data Engineering</Link>
              </li>
              <li>
                <Link to="/services/iot-solutions" className="hover:text-brand-orange transition-colors text-sm">IoT Solutions</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors text-sm">Custom Software</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-orange transition-colors text-sm">Cloud & Infrastructure</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400">889 2/13 Maradana Road, Colombo</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-sm text-slate-400">+94 71 015 1151</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-sm text-slate-400">hello@kodratek.lk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} KodraTek. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="/legal" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/legal" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/legal" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
