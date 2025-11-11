import { motion } from 'motion/react';
import { Linkedin, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const footerLinks = [
    { name: 'About', href: '#about' },
    { name: 'Spaces', href: '#spaces' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-[#0F172A] text-white pt-16 pb-8 overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-0 bg-gradient-to-br from-[#38BDF8]/10 via-transparent to-[#0EA5E9]/10"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] rounded-lg flex items-center justify-center">
                <span className="text-white">WH</span>
              </div>
              <span className="text-white text-xl">WorkHub Tunisia</span>
            </div>
            <p className="text-[#F8FAFC]/70 mb-6 max-w-md">
              Your space to create, connect, and grow. Join Tunisia's most vibrant professional community.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-[#1E293B] rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-[#38BDF8] hover:to-[#0EA5E9] transition-all duration-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-[#F8FAFC]/70 hover:text-[#38BDF8] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg mb-4">Stay Updated</h3>
            <p className="text-[#F8FAFC]/70 text-sm mb-4">
              Subscribe to our newsletter for the latest updates and events.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-[#1E293B] border border-[#38BDF8]/30 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#38BDF8] transition-colors duration-300"
              />
              <button className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-[#38BDF8]/30 transition-all duration-300">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1E293B] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#F8FAFC]/60 text-sm">
              © 2025 WorkHub Tunisia. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-[#F8FAFC]/60 hover:text-[#38BDF8] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-[#F8FAFC]/60 hover:text-[#38BDF8] transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
