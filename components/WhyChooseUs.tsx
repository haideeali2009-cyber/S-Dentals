'use client';
import { motion } from 'motion/react';
import { UserCheck, Laptop2, Sparkles, HeartHandshake, Clock, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Experienced Dentists',
      description: 'Highly qualified specialists with years of clinical experience.',
      icon: <UserCheck className="w-6 h-6" />
    },
    {
      title: 'Modern Technology',
      description: 'Advanced dental equipment for precise and painless treatments.',
      icon: <Laptop2 className="w-6 h-6" />
    },
    {
      title: 'Hygienic Environment',
      description: 'Strict sterilization matching international healthcare standards.',
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      title: 'Affordable Pricing',
      description: 'Premium dental care that fits your budget without compromising quality.',
      icon: <CheckCircle2 className="w-6 h-6" />
    },
    {
      title: 'Emergency Care',
      description: 'Immediate attention for severe toothaches and dental injuries.',
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: 'Personalized Plans',
      description: 'Custom treatment protocols designed specifically for your smile.',
      icon: <HeartHandshake className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop')] opacity-[0.03] bg-cover bg-center" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:order-2"
          >
            <div className="relative aspect-[4/5] object-cover rounded-[3rem] overflow-hidden bg-slate-800 shadow-2xl border-8 border-slate-800">
              <Image
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop"
                alt="Clinic Interior"
                fill
                className="object-cover object-center opacity-90 hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 bg-teal-600 p-8 rounded-3xl shadow-xl shadow-teal-900/50 hidden md:block border-4 border-slate-900"
            >
              <div className="text-4xl font-heading font-black text-white mb-1">100%</div>
              <div className="text-teal-100 font-medium tracking-wide uppercase text-sm">Patient<br/>Satisfaction</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-1"
          >
            <div className="font-heading text-teal-400 font-bold tracking-widest uppercase mb-3">Why Choose Us</div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Excellence in <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Dentistry</span>
            </h2>
            <p className="text-lg text-slate-300 mb-12 leading-relaxed">
              We stand out by combining state-of-the-art technology with compassionate care. 
              Our commitment to excellence ensures every visit is comfortable and effective.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{reason.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
