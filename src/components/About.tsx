import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Users, TrendingUp, Award, MapPin } from 'lucide-react';

interface AboutProps {
  aboutImage: string;
}

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function About({ aboutImage }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: Users, value: 500, suffix: '+', label: 'Members' },
    { icon: TrendingUp, value: 95, suffix: '%', label: 'Growth Rate' },
    { icon: Award, value: 50, suffix: '+', label: 'Events/Year' },
    { icon: MapPin, value: 3, suffix: '', label: 'Locations' },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 bg-white overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#38BDF8]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-[#0EA5E9]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-[#38BDF8] uppercase tracking-wider text-sm inline-block"
              >
                About WorkHub
              </motion.span>
              <div className="overflow-hidden mt-3 mb-6">
                <motion.h2
                  initial={{ y: 100 }}
                  animate={isInView ? { y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
                  className="text-3xl md:text-4xl lg:text-5xl text-[#1E293B]"
                >
                  More Than Just a{' '}
                  <span className="bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent animate-gradient" style={{ backgroundSize: '200% auto' }}>
                    Workspace
                  </span>
                </motion.h2>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[#1E293B]/70 text-lg mb-8"
            >
              WorkHub offers inspiring offices, meeting rooms, and community events that empower
              collaboration and innovation. We're building Tunisia's most vibrant professional
              community where entrepreneurs, freelancers, and teams thrive together.
            </motion.p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-gradient-to-br from-[#F8FAFC] to-[#E0F2FE] p-6 rounded-xl border border-[#38BDF8]/20 hover:shadow-lg hover:shadow-[#38BDF8]/20 transition-all duration-300"
                >
                  <stat.icon className="text-[#38BDF8] mb-3" size={28} />
                  <div className="text-2xl md:text-3xl text-[#1E293B]">
                    <Counter end={stat.value} />
                    {stat.suffix}
                  </div>
                  <div className="text-[#1E293B]/60 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <ImageWithFallback
                src={aboutImage}
                alt="WorkHub Office Environment"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 to-transparent" />
              
              {/* Overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/20 to-[#0EA5E9]/20"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
            
            {/* Animated Decorative Elements */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] rounded-full blur-2xl opacity-50"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                rotate: [90, 0, 90],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] rounded-full blur-2xl opacity-50"
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
}
