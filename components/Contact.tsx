'use client';
import { MapPin, Phone, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="font-heading text-blue-600 font-bold tracking-widest uppercase mb-3">Contact Us</div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-8">
              Get In Touch
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Phone</h4>
                  <a href="tel:03067861142" className="text-slate-600 hover:text-blue-600">0306 7861142</a>
                </div>
              </div>
              <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Hours</h4>
                  <p className="text-slate-600 text-sm">Mon - Sat: 9am - 9pm<br/>Sun: Closed</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 mb-10">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Location</h4>
                <p className="text-slate-600">364-A, Millat Chowk, Lahore - Sheikhupura - Faisalabad Rd, Gulistan Colony No.2, Faisalabad, Pakistan</p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full min-h-[400px] rounded-[2rem] overflow-hidden border-8 border-slate-50 shadow-2xl relative"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13615.340051642921!2d73.0858124!3d31.4470524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922690069cb5577%3A0x188ea073c08bd2ca!2sS&#39;Dent%20Clinic!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="S'Dent Clinic Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
