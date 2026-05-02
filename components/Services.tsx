'use client';
import { motion } from 'motion/react';
import { 
  Sparkle, Hexagon, Activity, SmilePlus, 
  Syringe, HeartPulse, UserCircle, Droplet, Search
} from 'lucide-react';

const services = [
  {
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile.',
    icon: <Sparkle className="w-8 h-8" />
  },
  {
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacements to restore your perfect smile.',
    icon: <Hexagon className="w-8 h-8" />
  },
  {
    title: 'Root Canal Treatment',
    description: 'Painless endodontic therapy to save severely infected or damaged teeth.',
    icon: <Activity className="w-8 h-8" />
  },
  {
    title: 'Braces & Aligners',
    description: 'Orthodontic solutions including traditional braces and clear aligners.',
    icon: <SmilePlus className="w-8 h-8" />
  },
  {
    title: 'Tooth Extraction',
    description: 'Safe and comfortable removal of problematic or wisdom teeth.',
    icon: <Syringe className="w-8 h-8" />
  },
  {
    title: 'Dental Fillings',
    description: 'Durable tooth-colored restorations for cavities and minor damage.',
    icon: <HeartPulse className="w-8 h-8" />
  },
  {
    title: 'Smile Makeover',
    description: 'Comprehensive cosmetic treatments tailored to transform your appearance.',
    icon: <UserCircle className="w-8 h-8" />
  },
  {
    title: 'Kids Dentistry',
    description: 'Gentle, friendly specialized care ensuring healthy smiles for children.',
    icon: <SmilePlus className="w-8 h-8" />
  },
  {
    title: 'Gum Treatment',
    description: 'Periodontal therapy to prevent and treat gum disease effectively.',
    icon: <Droplet className="w-8 h-8" />
  },
  {
    title: 'General Checkup',
    description: 'Routine oral examinations, cleaning, and preventative dental care.',
    icon: <Search className="w-8 h-8" />
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-heading text-blue-600 font-bold tracking-widest uppercase mb-3">Our Services</div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Comprehensive Dental Care
          </h2>
          <p className="text-lg text-slate-600">
            We offer a full spectrum of dental treatments under one roof. Our advanced 
            facility and expert team ensure the highest quality care for your smile.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:border-transparent hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-teal-600 mb-6 group-hover:text-amber-400 group-hover:border-transparent transition-colors shadow-sm">
                  {service.icon}
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-white transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed group-hover:text-blue-50 transition-colors">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
