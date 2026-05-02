'use client';
import { motion } from 'motion/react';
import { ArrowRight, Phone, Star } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-white">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[100px] opacity-70 border border-blue-100/50" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-teal-50 rounded-full blur-[80px] opacity-60" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-xs uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              #1 Dental Clinic in Faisalabad
            </div>
            
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-slate-900 mb-6">
              Healthy Smiles <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                Start Here.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
              Professional dental care with modern technology and patient-focused treatment in a luxury, hygienic environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="tel:03067861142"
                className="inline-flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-4 rounded-full transition-all shadow-xl shadow-blue-600/20 transform hover:-translate-y-1"
              >
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="tel:03067861142"
                className="inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-800 font-bold text-lg px-8 py-4 rounded-full transition-all"
              >
                <Phone className="w-5 h-5 text-teal-600" />
                Call Now
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                    <Image
                      src={`https://picsum.photos/seed/patient${i}/100/100`}
                      alt={`Patient ${i}`}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400 gap-1 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-slate-800 font-bold">500+</span> Happy Patients
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto lg:max-w-none"
          >
            <div className="relative aspect-[4/5] object-cover rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-slate-100 shadow-2xl shadow-blue-900/10 border-8 border-white">
              <Image
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop"
                alt="Modern Dental Clinic"
                fill
                priority
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute bottom-10 -left-6 md:-left-12 bg-white p-5 rounded-2xl shadow-xl shadow-slate-200/50 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Google Rating</div>
                <div className="text-xl font-heading font-black text-slate-900">5.0 / 5.0</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
