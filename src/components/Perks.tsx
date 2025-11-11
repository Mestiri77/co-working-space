import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Zap, Coffee, Users, MapPin, Clock } from 'lucide-react';

const perks = [
  { icon: Zap, text: 'High-speed Internet', color: 'from-yellow-400 to-orange-500' },
  { icon: Coffee, text: 'Free Coffee & Snacks', color: 'from-amber-600 to-amber-800' },
  { icon: Users, text: 'Networking Events', color: 'from-purple-400 to-purple-600' },
  { icon: MapPin, text: 'Central Location', color: 'from-red-400 to-pink-600' },
  { icon: Clock, text: '24/7 Access', color: 'from-blue-400 to-blue-600' },
];

export function Perks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 md:py-32 bg-[#0F172A] relative overflow-hidden">
      {/* Animated Decorative Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-3xl"
      />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(#38BDF8 1px, transparent 1px), linear-gradient(90deg, #38BDF8 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#38BDF8] uppercase tracking-wider text-sm">
            Member Benefits
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white mt-3">
            Why Professionals Choose{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
              WorkHub
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {perks.map((perk, index) => (
            <motion.div
              key={perk.text}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="group relative"
            >
              <div className="relative bg-[#1E293B]/50 backdrop-blur-sm rounded-2xl p-6 border border-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-all duration-500 h-full flex flex-col items-center text-center overflow-hidden">
                {/* Icon Container with enhanced animation */}
                <motion.div
                  className={`w-16 h-16 mb-4 rounded-xl bg-gradient-to-br ${perk.color} flex items-center justify-center shadow-lg`}
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <perk.icon className="text-white" size={28} />
                </motion.div>

                {/* Text */}
                <p className="text-white relative z-10">
                  {perk.text}
                </p>

                {/* Animated glow effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${perk.color} blur-xl`}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.15 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                  }}
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
