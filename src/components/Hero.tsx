import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRef, useState, useEffect } from 'react';
import { MagneticButton } from './MagneticButton';
import { ParticlesBackground } from './ParticlesBackground';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

interface HeroProps {
  heroImage: string;
}

export function Hero({ heroImage }: HeroProps) {
  const ref = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // Mouse parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 30 };
  const x = useSpring(mouseX, springConfig);
  const yMouse = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX - innerWidth / 2) / 50);
      mouseY.set((clientY - innerHeight / 2) / 50);
      setMousePosition({ x: clientX, y: clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden">
      {/* Dynamic gradient mesh background */}
      <div className="absolute inset-0 bg-[#0F172A]">
        {/* Animated gradient mesh */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 20% 50%, rgba(56, 189, 248, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(14, 165, 233, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 40% 20%, rgba(56, 189, 248, 0.1) 0%, transparent 50%)
            `,
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Grid overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(56, 189, 248, 0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(56, 189, 248, 0.5) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        
        <ParticlesBackground count={50} />
      </div>

      {/* Parallax Background Image */}
      <motion.div 
        style={{ y, scale }} 
        className="absolute inset-0 opacity-40"
      >
        <ImageWithFallback
          src={heroImage}
          alt="WorkHub Tunisia Coworking Space"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/80 via-[#0F172A]/60 to-[#0F172A]" />
      </motion.div>

      {/* Floating animated orbs with mouse parallax */}
      <motion.div
        style={{ x, y: yMouse }}
        animate={{
          y: [0, -40, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-gradient-to-br from-[#38BDF8]/20 to-[#0EA5E9]/20 rounded-full blur-3xl"
      />
      <motion.div
        style={{ 
          x: useTransform(x, (value) => -value),
          y: useTransform(yMouse, (value) => -value),
        }}
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-20 left-[10%] w-[600px] h-[600px] bg-gradient-to-br from-[#0EA5E9]/20 to-[#0284C7]/20 rounded-full blur-3xl"
      />

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex items-center justify-center px-4"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#38BDF8]/10 border border-[#38BDF8]/30 rounded-full px-5 py-2 backdrop-blur-sm"
              >
                <Sparkles className="text-[#38BDF8]" size={16} />
                <span className="text-[#38BDF8] text-sm">Premium Coworking in Tunisia</span>
              </motion.div>

              {/* Main Heading with split animation */}
              <div className="space-y-4">
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.1]"
                  >
                    Where Ideas
                  </motion.h1>
                </div>
                <div className="overflow-hidden">
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
                    className="relative inline-block"
                  >
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] bg-clip-text text-transparent leading-[1.1] relative">
                      Come to Life
                      {/* Animated underline */}
                      <motion.div
                        className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                      />
                    </h1>
                  </motion.div>
                </div>
              </div>

              {/* Description with reveal animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="space-y-4"
              >
                <p className="text-xl md:text-2xl text-[#F8FAFC]/80 max-w-2xl mx-auto lg:mx-0">
                  Join Tunisia's most vibrant workspace community. Flexible offices, inspiring events, and connections that matter.
                </p>
                
                {/* Features list */}
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                  {['24/7 Access', 'High-Speed WiFi', 'Modern Amenities'].map((feature, i) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                      className="flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2"
                    >
                      <Zap className="text-[#38BDF8]" size={14} />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <MagneticButton strength={0.2}>
                  <a
                    href="#contact"
                    className="group relative bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] text-white px-8 py-4 rounded-full overflow-hidden inline-flex items-center gap-2 shadow-lg shadow-[#38BDF8]/30 hover:shadow-xl hover:shadow-[#38BDF8]/40 transition-all"
                  >
                    <span className="relative z-10">Book Your Tour</span>
                    <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={20} />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#0EA5E9] to-[#0284C7]"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                </MagneticButton>
                
                <MagneticButton strength={0.2}>
                  <a
                    href="#pricing"
                    className="group relative bg-white/5 backdrop-blur-sm border-2 border-[#38BDF8]/50 text-white px-8 py-4 rounded-full overflow-hidden inline-flex items-center gap-2 hover:border-[#38BDF8] transition-all"
                  >
                    <span className="relative z-10">View Plans</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#38BDF8]/20 to-[#0EA5E9]/20"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </a>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right Content - Floating Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative hidden lg:block h-[600px]"
            >
              {/* Main floating card */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-0 right-0 w-[400px] h-[500px] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/10 to-transparent" />
                <ImageWithFallback
                  src={heroImage}
                  alt="Workspace"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent" />
                
                {/* Card content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#38BDF8] rounded-full animate-pulse" />
                      <span className="text-[#38BDF8] text-sm">Available Now</span>
                    </div>
                    <h3 className="text-2xl text-white">Premium Workspace</h3>
                    <p className="text-white/60">Starting from 350 TND/month</p>
                  </div>
                </div>
              </motion.div>

              {/* Small floating card 1 */}
              <motion.div
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -3, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute top-20 left-0 w-[180px] h-[180px] bg-gradient-to-br from-[#38BDF8]/20 to-[#0EA5E9]/20 backdrop-blur-xl rounded-2xl border border-[#38BDF8]/30 shadow-xl p-6"
              >
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] rounded-xl flex items-center justify-center mb-3">
                    <Users className="text-white" size={24} />
                  </div>
                  <p className="text-3xl text-white mb-1">500+</p>
                  <p className="text-white/60 text-sm">Members</p>
                </div>
              </motion.div>

              {/* Small floating card 2 */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 4, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                className="absolute bottom-32 left-20 w-[160px] h-[160px] bg-gradient-to-br from-[#0EA5E9]/20 to-[#0284C7]/20 backdrop-blur-xl rounded-2xl border border-[#0EA5E9]/30 shadow-xl p-6"
              >
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-xl flex items-center justify-center mb-3">
                    <Sparkles className="text-white" size={24} />
                  </div>
                  <p className="text-3xl text-white mb-1">50+</p>
                  <p className="text-white/60 text-sm">Events</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2 cursor-pointer"
              onClick={() => {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <div className="w-6 h-10 border-2 border-[#38BDF8] rounded-full flex justify-center pt-2 bg-white/5 backdrop-blur-sm">
                <motion.div
                  animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1 h-2 bg-[#38BDF8] rounded-full"
                />
              </div>
              <span className="text-[#38BDF8] text-xs uppercase tracking-wider">Explore</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// Import Users icon
import { Users } from 'lucide-react';
