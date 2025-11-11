import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Laptop, Building2, Users, Calendar } from 'lucide-react';

const spaces = [
  {
    icon: Laptop,
    title: 'Hot Desk',
    description: 'Flexible seat, access anytime, shared energy.',
    gradient: 'from-[#38BDF8] to-[#0EA5E9]',
  },
  {
    icon: Building2,
    title: 'Private Office',
    description: 'Enclosed office for focus and privacy.',
    gradient: 'from-[#0EA5E9] to-[#0284C7]',
  },
  {
    icon: Users,
    title: 'Meeting Room',
    description: 'Modern room with AV setup for teams.',
    gradient: 'from-[#0284C7] to-[#0369A1]',
  },
  {
    icon: Calendar,
    title: 'Event Space',
    description: 'Host workshops, talks, and community events.',
    gradient: 'from-[#0369A1] to-[#075985]',
  },
];

function SpaceCard({ space, index }: { space: typeof spaces[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / (rect.width / 2));
    mouseY.set((e.clientY - centerY) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
    >
      {/* Animated gradient background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${space.gradient} opacity-0 transition-opacity duration-500`}
        animate={{ opacity: isHovered ? 0.08 : 0 }}
      />

      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
        }}
        animate={isHovered ? { backgroundPosition: ['0% 0%', '200% 200%'] } : {}}
        transition={{ duration: 1.5, ease: 'linear' }}
      />

      {/* Icon with 3D effect */}
      <motion.div
        className={`relative w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${space.gradient} flex items-center justify-center shadow-lg`}
        style={{ transformStyle: 'preserve-3d', translateZ: 50 }}
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotateZ: isHovered ? 5 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <space.icon className="text-white" size={32} />
      </motion.div>

      {/* Content */}
      <motion.div style={{ transformStyle: 'preserve-3d', translateZ: 30 }}>
        <h3 className="text-xl text-[#1E293B] mb-3 relative">
          {space.title}
        </h3>
        <p className="text-[#1E293B]/70 relative leading-relaxed">
          {space.description}
        </p>
      </motion.div>

      {/* Bottom gradient line */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${space.gradient}`}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Corner accent */}
      <motion.div
        className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${space.gradient} opacity-0`}
        style={{ borderRadius: '0 24px 0 100%' }}
        animate={{ opacity: isHovered ? 0.1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export function Spaces() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="spaces" className="relative py-20 md:py-32 bg-gradient-to-b from-white to-[#F8FAFC] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#38BDF8]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#0EA5E9]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[#38BDF8] uppercase tracking-wider text-sm inline-block"
          >
            Our Spaces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl text-[#1E293B] mt-3"
          >
            Choose Your{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#38BDF8] bg-clip-text text-transparent animate-gradient" style={{ backgroundSize: '200% auto' }}>
              Space
            </span>
          </motion.h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {spaces.map((space, index) => (
            <SpaceCard key={space.title} space={space} index={index} />
          ))}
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
