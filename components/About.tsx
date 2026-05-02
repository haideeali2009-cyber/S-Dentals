'use client';
import { motion } from 'motion/react';
import { ShieldCheck, Stethoscope, Smile, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const features = [
    {
      icon: <Stethoscope className="w-6 h-6" />,
      title: 'Experienced Care',
      description: 'Expert team of highly qualified dental professionals dedicated to your oral health.',
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Modern Equipment',
      description: 'State-of-the-art dental technology ensuring precise, painless, and effective treatments.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Hygienic Environment',
      description: 'Strict sterilization protocols matching international healthcare standards.',
    },
    {
      icon: <Smile className="w-6 h-6" />,
      title: 'Patient Satisfaction',
      description: 'Creating comfortable, anxiety-free experiences for patients of all ages.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Images Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative grid grid-cols-2 gap-4 md:gap-6"
          >
            <div className="flex flex-col gap-4 md:gap-6 pt-10 md:pt-20">
              <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop"
                  alt="Modern Dental Equipment"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
                  alt="Dental Clinic Interior"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4 md:gap-6 pb-10 md:pb-20">
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-white shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop"
                  alt="Smiling Dentist"
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-teal-600 rounded-[2rem] p-8 md:p-10 text-white flex flex-col justify-center items-start shadow-xl">
                <div className="text-5xl md:text-6xl font-black font-heading mb-2">10+</div>
                <div className="text-teal-100 font-medium text-lg leading-tight uppercase tracking-wider">
                  Years of <br /> Excellence
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="font-heading text-teal-600 font-bold tracking-widest uppercase mb-3">About S&apos;Dent Clinic</div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Redefining Dental Care in Faisalabad.
            </h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              At S&apos;Dent Clinic, we believe a healthy smile is the foundation of a confident life. 
              Our mission is to provide world-class, affordable dental care in a comfortable 
              and relaxing environment. From routine checkups to complex smile makeovers, 
              we handle everything with precision and care.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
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
