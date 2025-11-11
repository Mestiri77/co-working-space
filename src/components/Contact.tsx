import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Request sent! We\'ll contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      content: 'Lac 2, Tunis, Tunisia',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+216 71 123 456',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@workhub.tn',
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 bg-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#38BDF8]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0EA5E9]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#38BDF8] uppercase tracking-wider text-sm">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1E293B] mt-3 mb-4">
            Book Your{' '}
            <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
              Visit
            </span>
          </h2>
          <p className="text-[#1E293B]/70 text-lg">
            We'd love to show you around and discuss how WorkHub can support your goals.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-br from-white to-[#F8FAFC] p-8 rounded-3xl shadow-xl border border-[#38BDF8]/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[#1E293B] mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border-[#38BDF8]/30 focus:border-[#38BDF8] focus:ring-[#38BDF8]"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[#1E293B] mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border-[#38BDF8]/30 focus:border-[#38BDF8] focus:ring-[#38BDF8]"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-[#1E293B] mb-2">
                  Phone
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border-[#38BDF8]/30 focus:border-[#38BDF8] focus:ring-[#38BDF8]"
                  placeholder="+216 XX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[#1E293B] mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full min-h-[150px] border-[#38BDF8]/30 focus:border-[#38BDF8] focus:ring-[#38BDF8]"
                  placeholder="Tell us about your needs..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] text-white py-4 rounded-lg hover:shadow-xl hover:shadow-[#38BDF8]/30 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Send Request</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Send size={20} className="group-hover:rotate-45 transition-transform duration-300" />
                </motion.div>
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-gradient-to-br from-[#F8FAFC] to-[#E0F2FE] p-6 rounded-xl border border-[#38BDF8]/20 flex items-start gap-4 hover:shadow-lg hover:shadow-[#38BDF8]/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#38BDF8] to-[#0EA5E9] rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-[#1E293B] mb-1">{info.title}</h3>
                    <p className="text-[#1E293B]/70">{info.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-lg h-[300px] border border-[#38BDF8]/20"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.8277843749844!2d10.194389!3d36.862725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd34fda3d38f49%3A0xc10d6e3af7cb8a8e!2sLac%202%2C%20Tunis%2C%20Tunisia!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="WorkHub Tunisia Location"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
