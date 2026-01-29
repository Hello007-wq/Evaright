import React from 'react';
import { Phone, Facebook, Twitter, Instagram, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/evaright logo.png" alt="Evaright Junior Academy logo" className="w-8 h-8 rounded-lg object-contain" />
              <span className="font-display font-bold text-lg">Evaright Junior Academy</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building bright futures from the start. We provide a nurturing environment where children can thrive academically and socially.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#subjects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Subjects</a></li>
              <li><a href="#teachers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Our Teachers</a></li>
              <li><a href="#gallery" className="text-sm text-muted-foreground hover:text-primary transition-colors">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-6">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={16} className="text-primary" />
                <span>0772 925 642 / 0780 347 608</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={16} className="text-primary" />
                <span>info@evaright.ac.zw</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={16} className="text-primary" />
                <span>123 School Ave, Harare, Zimbabwe</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider mb-6">Portal Access</h3>
            <div className="flex flex-col gap-3">
              <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">Student Login</Link>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">Parent Login</Link>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">Admin Portal</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Evaright Junior Academy. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
