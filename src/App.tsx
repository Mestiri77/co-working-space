import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Spaces } from './components/Spaces';
import { Perks } from './components/Perks';
import { Gallery } from './components/Gallery';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { CustomCursor } from './components/CustomCursor';
import { SmoothScroll } from './components/SmoothScroll';
import { ScrollProgress } from './components/ScrollProgress';
import { useEffect } from 'react';

function App() {
  // Image URLs from Unsplash
  const heroImage = 'https://images.unsplash.com/photo-1560821630-1a7c45c3286e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dvcmtpbmclMjBzcGFjZSUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfHx8fDE3NjI4MjY3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080';
  const aboutImage = 'https://images.unsplash.com/photo-1622131815379-476bbefa631c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjBsYXB0b3BzfGVufDF8fHx8MTc2MjgyNjc5NXww&ixlib=rb-4.1.0&q=80&w=1080';
  const galleryImages = [
    'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dvcmtpbmclMjBsb3VuZ2V8ZW58MXx8fHwxNzYyODI2Nzk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1571624436279-b272aff752b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBtZWV0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NjI4MjY3OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/flagged/photo-1576485436509-a7d286952b65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsYWJvcmF0aXZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2Mjc0OTM2OHww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1555758656-192db868857f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3dvcmtpbmclMjBldmVudCUyMHNwYWNlfGVufDF8fHx8MTc2MjgyNjc5NXww&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  // Hide default cursor on desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    if (mediaQuery.matches) {
      document.body.style.cursor = 'none';
      document.querySelectorAll('a, button, input, textarea').forEach((el) => {
        (el as HTMLElement).style.cursor = 'none';
      });
    }
    
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white overflow-x-hidden">
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <Hero heroImage={heroImage} />
        <About aboutImage={aboutImage} />
        <Spaces />
        <Perks />
        <Gallery images={galleryImages} />
        <Pricing />
        <Testimonials />
        <Contact />
        <Footer />
        <Toaster position="top-right" />
      </div>
    </SmoothScroll>
  );
}

export default App;
