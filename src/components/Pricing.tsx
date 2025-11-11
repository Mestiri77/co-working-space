import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Day Pass',
    price: '40 TND',
    period: '/day',
    features: ['Open desk access', 'High-speed Wi-Fi', 'Free coffee & tea', 'Access to common areas'],
    popular: false,
    gradient: 'from-[#38BDF8] to-[#0EA5E9]',
  },
  {
    name: 'Monthly',
    price: '350 TND',
    period: '/month',
    features: [
      'Dedicated desk',
      'High-speed Wi-Fi',
      'Free coffee & snacks',
      'Events access',
      'Meeting room credits',
      'Mail handling',
    ],
    popular: true,
    gradient: 'from-[#0EA5E9] to-[#0284C7]',
  },
  {
    name: 'Team Office',
    price: 'On Request',
    period: '',
    features: [
      'Private office space',
      'Custom layout',
      'Dedicated phone line',
      'Priority support',
      'Unlimited meeting rooms',
      'Team events access',
    ],
    popular: false,
    gradient: 'from-[#0284C7] to-[#0369A1]',
  },
];

export function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="relative py-20 md:py-32 bg-gradient-to-b from-[#F8FAFC] to-white overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-[#38BDF8]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#0EA5E9]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#38BDF8] uppercase tracking-wider text-sm">
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1E293B] mt-3">
            Flexible{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
              Membership Plans
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className={`relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 ${
                plan.popular ? 'ring-2 ring-[#38BDF8] transform md:scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className={`bg-gradient-to-r ${plan.gradient} text-white px-6 py-2 rounded-full text-sm shadow-lg`}>
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl text-[#1E293B] mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className={`text-4xl md:text-5xl bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-[#1E293B]/60">
                      {plan.period}
                    </span>
                  )}
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Check size={14} className="text-white" />
                    </div>
                    <span className="text-[#1E293B]/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#contact"
                className={`block w-full py-4 rounded-lg text-center transition-all duration-300 ${
                  plan.popular
                    ? `bg-gradient-to-r ${plan.gradient} text-white shadow-lg hover:shadow-xl hover:shadow-[#38BDF8]/30 transform hover:scale-105`
                    : 'bg-[#F8FAFC] text-[#1E293B] hover:bg-gradient-to-r hover:from-[#38BDF8] hover:to-[#0EA5E9] hover:text-white'
                }`}
              >
                Join Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-[#1E293B]/60 mt-12"
        >
          All plans include access to high-speed internet, printing services, and our community events.{' '}
          <a href="#contact" className="text-[#38BDF8] hover:underline">
            Contact us
          </a>{' '}
          for custom enterprise solutions.
        </motion.p>
      </div>
    </section>
  );
}
