import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Amina H.',
    role: 'Tech Entrepreneur',
    text: 'Great vibe, great people — I found my business partners here! WorkHub has been instrumental in growing my startup.',
    rating: 5,
  },
  {
    name: 'Youssef B.',
    role: 'Freelance Designer',
    text: 'The best coworking experience in Tunis, hands down. The community is supportive and the facilities are top-notch.',
    rating: 5,
  },
  {
    name: 'Leila M.',
    role: 'Content Creator',
    text: 'WorkHub gave me the professional space I needed to focus and grow. The networking events are fantastic!',
    rating: 5,
  },
  {
    name: 'Karim S.',
    role: 'Software Developer',
    text: 'Fast internet, comfortable workspace, and amazing coffee. What more could a developer ask for?',
    rating: 5,
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 md:py-32 bg-[#0F172A] relative overflow-hidden">
      {/* Animated Decorative Background */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#38BDF8]/5 rounded-full blur-3xl"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#38BDF8] uppercase tracking-wider text-sm">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white mt-3">
            Community{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
              Voices
            </span>
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
          className="relative"
        >
          <div className="bg-[#1E293B]/50 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-[#38BDF8]/20 shadow-2xl shadow-[#38BDF8]/10">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 opacity-20">
              <Quote size={64} className="text-[#38BDF8]" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-[#38BDF8]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-white text-lg md:text-xl text-center mb-8 leading-relaxed">
                "{currentTestimonial.text}"
              </p>

              {/* Author */}
              <div className="text-center">
                <p className="text-white text-xl mb-1">
                  {currentTestimonial.name}
                </p>
                <p className="text-[#38BDF8]">
                  {currentTestimonial.role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-[#1E293B]/50 backdrop-blur-md hover:bg-[#38BDF8] text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-[#38BDF8]/20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextTestimonial}
              className="bg-[#1E293B]/50 backdrop-blur-md hover:bg-[#38BDF8] text-white p-3 rounded-full transition-all duration-300 hover:scale-110 border border-[#38BDF8]/20"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-[#38BDF8] w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
