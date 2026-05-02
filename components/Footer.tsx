'use client';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex flex-col items-start mb-6">
              <span className="font-heading font-black text-3xl tracking-tighter text-white">
                S&apos;Dent<span className="text-teal-500">.</span>
              </span>
              <span className="font-heading text-[10px] uppercase tracking-widest text-slate-400 font-bold">
                Dental Clinic
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Premium dental care in Faisalabad. We combine modern technology with a comfortable environment to give you the perfect smile.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-teal-600 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-teal-600 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-teal-600 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Our Services</a></li>
              <li><a href="#reviews" className="hover:text-teal-400 transition-colors">Patient Reviews</a></li>
              <li><a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Teeth Whitening</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Dental Implants</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Root Canal</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Braces & Aligners</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Smile Makeover</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1" />
                <span className="text-sm">364-A, Millat Chowk, Lahore - Sheikhupura - Faisalabad Rd, Gulistan Colony No.2, Faisalabad, Pakistan</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <a href="tel:03067861142" className="hover:text-teal-400 transition-colors">0306 7861142</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <a href="mailto:info@sdentclinic.com" className="hover:text-teal-400 transition-colors">info@sdentclinic.com</a>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} S&apos;Dent Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
