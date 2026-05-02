'use client';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const reviews = [
  {
    name: 'Ahmed Ali',
    feedback: 'Best dental clinic in Faisalabad! The staff is very professional and the environment is extremely clean. Highly recommend for any dental issues.',
    rating: 5,
  },
  {
    name: 'Fatima Zafar',
    feedback: 'Had my root canal done here. Was very scared initially but the doctor made it completely painless. State of the art equipment!',
    rating: 5,
  },
  {
    name: 'Usman Tariq',
    feedback: 'Got teeth whitening and scaling done. The results are amazing. Very affordable prices for the premium service they provide.',
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="font-heading text-teal-600 font-bold tracking-widest uppercase mb-3">Testimonials</div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-lg text-slate-600">
            We take pride in delivering exceptional dental care. Don&apos;t just take our word for it—read real stories from our satisfied patients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 relative border border-slate-100"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-blue-50 opacity-50" />
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 italic">&quot;{review.feedback}&quot;</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center text-teal-800 font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-slate-500">Verified Patient</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
