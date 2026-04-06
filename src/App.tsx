import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  ShieldCheck,
  Users,
  Award,
  Sparkles,
  MessageCircle,
  Heart
} from "lucide-react";
import { useState, useEffect } from "react";
import Lenis from "lenis";

const coreServices = [
  {
    title: "Root Canal",
    description: "Specialized, pain-free root canal treatments to save your natural teeth.",
    icon: <ShieldCheck className="w-6 h-6" />,
    color: "bg-brand-pink",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing for a healthy, hygienic smile.",
    icon: <Sparkles className="w-6 h-6" />,
    color: "bg-brand-blue",
    image: "https://images.unsplash.com/photo-1667133295308-9ef24f71952e?q=80&w=757&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Dental Implants",
    description: "Modern tooth replacement solutions that look and feel completely natural.",
    icon: <Award className="w-6 h-6" />,
    color: "bg-brand-green",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Tooth Extraction",
    description: "Gentle and safe tooth removal procedures with minimal discomfort.",
    icon: <Users className="w-6 h-6" />,
    color: "bg-brand-beige",
    image: "https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with veneers, bonding, and aesthetic enhancements.",
    icon: <Heart className="w-6 h-6" />,
    color: "bg-brand-accent/50",
    image: "https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?q=80&w=729&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

const whyChooseUs = [
  {
    title: "Experienced Dentist",
    description: "Dr. Subodh Bhati brings years of clinical expertise to every patient.",
    icon: <Award className="w-5 h-5" />,
    color: "bg-brand-pink"
  },
  {
    title: "Clear Communication",
    description: "We explain every step of your treatment in simple, easy terms.",
    icon: <MessageCircle className="w-5 h-5" />,
    color: "bg-brand-blue"
  },
  {
    title: "Painless Treatment",
    description: "Our focus is on your comfort, ensuring a stress-free dental experience.",
    icon: <ShieldCheck className="w-5 h-5" />,
    color: "bg-brand-green"
  },
  {
    title: "Clean Clinic",
    description: "Strict sterilization protocols and a modern, hygienic environment.",
    icon: <Sparkles className="w-5 h-5" />,
    color: "bg-brand-beige"
  },
  {
    title: "Trusted by Patients",
    description: "Indore's highest-rated clinic with a 5.0-star reputation.",
    icon: <Star className="w-5 h-5" />,
    color: "bg-brand-accent/50"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-warm selection:bg-brand-accent/50">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="glass-nav flex items-center justify-between w-[92%] md:w-auto">
        <button onClick={() => scrollToSection('home')} className="font-serif italic font-bold text-lg md:text-xl text-brand-primary">
          Dr. Bhati's
        </button>

        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('services')} className="text-xs font-semibold uppercase tracking-widest text-brand-primary/60 hover:text-brand-primary transition-colors">Services</button>
          <button onClick={() => scrollToSection('why-us')} className="text-xs font-semibold uppercase tracking-widest text-brand-primary/60 hover:text-brand-primary transition-colors">Why Us</button>
          <button onClick={() => scrollToSection('reviews')} className="text-xs font-semibold uppercase tracking-widest text-brand-primary/60 hover:text-brand-primary transition-colors">Reviews</button>
          <button onClick={() => scrollToSection('contact')} className="text-xs font-semibold uppercase tracking-widest text-brand-primary/60 hover:text-brand-primary transition-colors">Contact</button>
        </div>

        <a href="tel:+919630107600" className="hidden md:flex items-center gap-2 bg-brand-primary text-white px-6 py-2 rounded-full text-xs font-bold hover:scale-105 transition-transform">
          Book Appointment <ArrowRight className="w-3 h-3" />
        </a>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="md:hidden relative z-[110] w-10 h-10 flex flex-col items-center justify-center gap-1.5 p-2 text-brand-primary active:scale-90 transition-transform"
          aria-label="Toggle Menu"
        >
          <motion.span 
            animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-current rounded-full origin-center"
          />
          <motion.span 
            animate={isMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
            className="w-6 h-0.5 bg-current rounded-full"
          />
          <motion.span 
            animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-current rounded-full origin-center"
          />
        </button>

      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/98 backdrop-blur-3xl md:hidden overflow-hidden"
          >
            <div className="h-full flex flex-col px-8 pt-32 pb-12">
              <div className="flex-grow flex flex-col justify-center space-y-8">
                {['home', 'services', 'why-us', 'reviews', 'contact'].map((item, i) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, type: "spring", stiffness: 100 }}
                    onClick={() => {
                      scrollToSection(item);
                      setIsMenuOpen(false);
                    }}
                    className="text-left"
                  >
                    <span className="block text-5xl font-serif italic font-medium text-brand-primary capitalize active:opacity-50 transition-opacity">
                      {item.replace('-', ' ')}
                    </span>
                  </motion.button>
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-8 pt-8 border-t border-brand-primary/10"
              >
                <div className="grid grid-cols-1 gap-4">
                  <a href="tel:+919630107600" className="btn-primary w-full py-4 text-base">
                    <Phone className="w-5 h-5" /> Book Appointment
                  </a>
                  <a href="https://wa.me/919630107600" className="flex items-center justify-center gap-2 text-brand-primary font-bold py-3 bg-brand-accent/30 rounded-full active:scale-95 transition-transform">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" /> WhatsApp Now
                  </a>
                </div>

                <div className="space-y-2 text-center opacity-60">
                  <p className="text-xs font-bold uppercase tracking-widest">Indore, Madhya Pradesh</p>
                  <p className="text-sm">1145, Part I, Scheme No. 114</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="bg-brand-accent pt-24 pb-12 md:pt-40 md:pb-32 rounded-b-[2rem] md:rounded-b-[4rem]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="micro-label mb-3 md:mb-8"
            >
              TRUSTED DENTAL CARE IN INDORE
            </motion.p>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-9xl mb-4 md:mb-8 leading-[1.1] tracking-tight font-bold px-1"
            >
              Gentle care <br />
              <span className="italic font-light text-brand-primary/60">you can trust.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-brand-muted text-sm md:text-xl mb-6 md:mb-12 max-w-xl mx-auto px-2 leading-relaxed"
            >
              Trusted by patients across Indore for painless, professional, and personalized dental treatments.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8 md:mb-16 px-2"
            >
              <button onClick={() => scrollToSection('contact')} className="btn-primary px-8 py-4 text-sm w-full sm:w-auto shadow-lg active:scale-95 transition-transform">
                Book Appointment
              </button>
              <a href="https://wa.me/919630107600" className="flex items-center justify-center gap-2 text-brand-primary font-bold hover:opacity-70 transition-opacity w-full sm:w-auto py-3 bg-white/30 rounded-full sm:bg-transparent active:bg-white/50">
                <MessageCircle className="w-5 h-5 text-[#25D366]" /> WhatsApp Now
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="inline-flex items-center gap-3 bg-white/40 backdrop-blur-sm px-5 py-2.5 md:px-6 md:py-3 rounded-full mb-12 md:mb-16 border border-white/20"
            >
              <div className="flex text-brand-primary">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" />)}
              </div>
              <span className="text-[10px] md:text-[11px] font-bold text-brand-primary tracking-tight">5.0 Rating (119+ Reviews)</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-5xl mx-auto rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Dr. Bhati's Dental Clinic" 
                className="w-full h-[300px] md:h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="bg-white py-10 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-20 gap-4 md:gap-8">
              <div className="max-w-2xl">
                <h2 className="text-3xl sm:text-4xl md:text-7xl mb-3 md:mb-8 tracking-tight font-bold leading-tight">Professional <span className="italic font-light">treatments</span> for your family.</h2>
                <p className="text-brand-muted text-sm sm:text-base md:text-lg leading-relaxed">From routine checkups to specialized root canals, Dr. Subodh Bhati provides expert care with a gentle touch.</p>
              </div>
              <button onClick={() => scrollToSection('contact')} className="text-[11px] md:text-xs font-bold uppercase tracking-widest border-b-2 border-brand-primary pb-1 hover:text-brand-primary/60 transition-colors active:scale-95">
                BOOK A CONSULTATION
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
              {coreServices.map((service, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`${service.color} rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col h-full group cursor-pointer shadow-sm`}
                >
                  <div className="p-8 md:p-10 flex-grow">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-white/40 backdrop-blur-sm rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl mb-3 md:mb-4">{service.title}</h3>
                    <p className="text-brand-primary/60 text-xs md:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="px-5 pb-5 md:px-6 md:pb-6 mt-auto">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-32 md:h-40 object-cover rounded-2xl md:rounded-3xl group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 md:mt-24 text-center px-4">
              <button onClick={() => scrollToSection('contact')} className="btn-primary px-10 py-4 md:px-12 md:py-5 text-sm md:text-base shadow-xl w-full sm:w-auto">
                Book Your Appointment Now
              </button>
              <p className="mt-4 md:mt-6 text-brand-muted text-[10px] md:text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <Star className="w-3 h-3 fill-brand-primary text-brand-primary" /> 5.0 Rating (119+ Reviews)
              </p>
            </div>
          </div>
        </section>

        {/* Treatment Process Section */}
        <section className="bg-brand-accent py-16 md:py-32 rounded-[2.5rem] md:rounded-[4rem] mx-2 md:mx-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-24">
              <p className="micro-label mb-3">OUR APPROACH</p>
              <h2 className="text-3xl sm:text-4xl md:text-7xl tracking-tight font-bold">Simple steps to your <span className="italic font-light">perfect smile.</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                { step: "01", title: "Consultation", desc: "Initial checkup and understanding your dental concerns in a relaxed environment." },
                { step: "02", title: "Diagnosis", desc: "Detailed examination using modern diagnostic tools for precise treatment planning." },
                { step: "03", title: "Treatment", desc: "Expert dental care delivered with precision, care, and a gentle touch." },
                { step: "04", title: "Aftercare", desc: "Personalized guidance on maintaining your results for a lifelong healthy smile." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/40 backdrop-blur-sm p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/20 relative group hover:bg-white/60 transition-colors"
                >
                  <span className="text-5xl md:text-6xl font-serif italic font-bold text-brand-primary/10 absolute top-4 right-6 md:top-6 md:right-8 group-hover:text-brand-primary/20 transition-colors">{item.step}</span>
                  <h3 className="text-xl md:text-2xl mb-3 md:mb-4 font-bold">{item.title}</h3>
                  <p className="text-brand-primary/60 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Who We Treat Section */}
        <section className="py-16 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
              <div>
                <p className="micro-label mb-4 md:mb-6">CARE FOR EVERYONE</p>
                <h2 className="text-3xl sm:text-4xl md:text-7xl mb-6 md:mb-8 tracking-tight font-bold">Comprehensive care <br /><span className="italic font-light">for all ages.</span></h2>
                <p className="text-brand-muted text-sm md:text-lg mb-8 md:mb-12 leading-relaxed">Whether it's your child's first visit or a complex restoration, we provide specialized care tailored to every stage of life.</p>
                
                <div className="space-y-4 md:space-y-6">
                  {[
                    { title: "Kids & Teens", desc: "Gentle first visits and preventive pediatric care to build lifelong healthy habits." },
                    { title: "Adults", desc: "Modern restorative and cosmetic solutions for busy professionals and active adults." },
                    { title: "Seniors", desc: "Specialized geriatric dental care focusing on comfort and functional restoration." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 md:gap-6 items-start">
                      <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-accent flex-shrink-0 mt-1 flex items-center justify-center">
                        <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-brand-primary" />
                      </div>
                      <div>
                        <h4 className="text-lg md:text-xl font-bold mb-0.5 md:mb-1">{item.title}</h4>
                        <p className="text-brand-muted text-xs md:text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative mt-8 md:mt-0">
                <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Family Dental Care" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-brand-accent p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-xl border border-white/20 hidden sm:block">
                  <p className="text-xl md:text-2xl font-serif italic font-bold text-brand-primary">"Trusted by families <br /> across Indore"</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mid-page Trust Banner */}
        <section className="py-16 md:py-40 bg-brand-primary text-white overflow-hidden relative mx-2 md:mx-0 rounded-[2rem] md:rounded-none">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-5xl md:text-8xl mb-8 md:mb-12 tracking-tighter font-bold leading-tight">
                Your smile is our priority. <br />
                <span className="text-brand-accent italic font-light">Experience world-class care.</span>
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4">
                <button onClick={() => scrollToSection('contact')} className="bg-brand-accent text-brand-primary px-10 py-4 md:px-12 md:py-5 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform shadow-2xl w-full sm:w-auto">
                  Book Your Consultation
                </button>
                <a href="tel:+919630107600" className="text-white/80 hover:text-white font-bold flex items-center justify-center gap-2 transition-colors py-2">
                  <Phone className="w-5 h-5" /> Call +91 96301 07600
                </a>
              </div>
              <p className="mt-8 md:mt-12 text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">Indore's Highest Rated Dental Clinic</p>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-us" className="bg-brand-warm py-10 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 md:mb-20">
              <h2 className="text-3xl sm:text-4xl md:text-7xl mb-2 md:mb-6 tracking-tight font-bold">Why patients trust us</h2>
              <p className="text-brand-muted max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed px-1">Experience the difference of a clinic that combines clinical excellence with a human touch.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
              {whyChooseUs.map((point, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`${point.color} p-10 rounded-[2.5rem] border border-brand-primary/5 shadow-sm`}
                >
                  <div className="w-10 h-10 bg-white/40 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 text-brand-primary">
                    {point.icon}
                  </div>
                  <h3 className="text-2xl mb-4">{point.title}</h3>
                  <p className="text-brand-primary/60 text-sm leading-relaxed">{point.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 md:mt-24 flex flex-col items-center gap-6 md:gap-8 px-4">
              <div className="flex flex-wrap justify-center gap-6 md:gap-16">
                <div className="flex items-center gap-2 md:gap-3">
                  <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-brand-primary" />
                  <span className="font-bold text-xs md:text-base text-brand-primary/80">ISO Certified Clinic</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-brand-primary" />
                  <span className="font-bold text-xs md:text-base text-brand-primary/80">10,000+ Happy Patients</span>
                </div>
                <div className="flex items-center gap-2 md:gap-3">
                  <Star className="w-5 h-5 md:w-6 md:h-6 text-brand-primary" />
                  <span className="font-bold text-xs md:text-base text-brand-primary/80">5.0 Google Rating</span>
                </div>
              </div>
              
              <a href="tel:+919630107600" className="btn-primary px-10 py-4 md:px-12 md:py-5 flex items-center gap-3 w-full sm:w-auto justify-center">
                <Phone className="w-5 h-5" /> Call To Book Now
              </a>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="reviews" className="bg-brand-blue py-10 md:py-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="micro-label text-center mb-8 md:mb-16 !text-brand-primary/40">PATIENT EXPERIENCES</p>
            
            <div className="grid lg:grid-cols-2 gap-6 md:gap-12 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 md:p-16 rounded-[2rem] md:rounded-[3.5rem] shadow-2xl relative border border-brand-primary/5"
              >
                <div className="absolute top-6 left-6 md:top-12 md:left-12 text-brand-primary/5">
                  <MessageCircle className="w-12 h-12 md:w-24 md:h-24 fill-current" />
                </div>
                <p className="text-xl sm:text-2xl md:text-5xl italic font-light text-brand-primary mb-6 md:mb-12 relative z-10 leading-tight tracking-tight">
                  "Dr. Bhati is very <span className="font-medium">soft-spoken</span> and professional. My root canal was completely painless. Highly recommend for any dental issues."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-accent rounded-full flex items-center justify-center font-bold text-brand-primary text-sm md:text-base">R</div>
                  <div>
                    <p className="font-bold text-brand-primary text-sm md:text-base">Rahul Sharma</p>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-brand-primary/40">INDORE RESIDENT</p>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-8">
                {[
                  { name: "Priya Verma", text: "Best dental clinic in Indore. The staff is very friendly and the clinic is very clean. I trust Dr. Subodh for my entire family.", initial: "PV" },
                  { name: "Ankit Jain", text: "Very clear communication about the treatment and costs. Successful implant surgery. Thank you Dr. Bhati and team.", initial: "AJ" }
                ].map((t, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="bg-white/40 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/20"
                  >
                    <p className="text-lg italic text-brand-primary/80 mb-8 leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {t.initial}
                      </div>
                      <span className="font-bold text-brand-primary">{t.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-12 md:mt-24 text-center px-4">
              <a 
                href="https://wa.me/919630107600?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white text-brand-primary px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 transition-transform w-full sm:w-auto"
              >
                <MessageCircle className="w-6 h-6 text-[#25D366]" /> WhatsApp Now
              </a>
              <p className="mt-4 md:mt-6 text-brand-primary/40 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Join 119+ satisfied patients in Indore</p>
            </div>
          </div>
        </section>

        {/* Timings Section */}
        <section className="bg-white py-10 md:py-32">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-6xl mb-6 md:mb-12 tracking-tight font-bold">Clinic Timings</h2>
            <div className="bg-brand-warm rounded-[1.5rem] md:rounded-[3rem] p-6 md:p-12 border border-brand-primary/5">
              <div className="flex justify-between items-center py-4 md:py-6 border-b border-brand-primary/10">
                <span className="text-sm sm:text-lg md:text-xl font-medium">Monday – Saturday</span>
                <span className="text-sm sm:text-lg md:text-xl text-brand-primary/60">11:00 AM – 8:30 PM</span>
              </div>
              <div className="flex justify-between items-center py-4 md:py-6">
                <span className="text-sm sm:text-lg md:text-xl font-medium">Sunday</span>
                <span className="text-sm sm:text-lg md:text-xl text-red-500 font-bold uppercase tracking-widest">Closed</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="bg-brand-warm py-10 md:py-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl md:text-8xl mb-6 md:mb-12 tracking-tight font-bold leading-tight">Get in touch <br /><span className="italic font-light">with us.</span></h2>
                
                <div className="space-y-4 md:space-y-10">
                  <a href="tel:+919630107600" className="flex items-center gap-4 md:gap-6 group active:scale-95 transition-transform">
                    <div className="w-11 h-11 md:w-14 md:h-14 bg-brand-primary text-white rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Phone className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="micro-label mb-0.5 md:mb-1">CALL US</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-medium text-brand-primary">+91 96301 07600</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-11 h-11 md:w-14 md:h-14 bg-brand-primary text-white rounded-xl md:rounded-2xl flex items-center justify-center">
                      <MapPin className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="micro-label mb-0.5 md:mb-1">VISIT US</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-medium text-brand-primary leading-tight">1145, Part I, Scheme No. 114, Indore</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="w-11 h-11 md:w-14 md:h-14 bg-brand-primary text-white rounded-xl md:rounded-2xl flex items-center justify-center">
                      <Clock className="w-4 h-4 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="micro-label mb-0.5 md:mb-1">TIMINGS</p>
                      <p className="text-lg sm:text-xl md:text-2xl font-medium text-brand-primary leading-tight">Mon–Sat: 11 AM – 8:30 PM</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl h-[350px] md:h-[500px] border-4 md:border-8 border-white"
              >
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14715.625118416694!2d75.8730807!3d22.7688591!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963035fd0c4c8bd%3A0x369781e8dd35030a!2sDr.%20Bhati&#39;s%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1775499802663!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-accent pt-20 pb-10 md:pt-32 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-6xl md:text-[10rem] font-serif font-bold tracking-tighter text-brand-primary">Dr. Bhati's</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-24">
            <div>
              <p className="micro-label mb-4 md:mb-6">QUICK LINKS</p>
              <ul className="space-y-2 md:space-y-4">
                <li><button onClick={() => scrollToSection('home')} className="text-base md:text-lg font-medium text-brand-primary/60 hover:text-brand-primary transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-base md:text-lg font-medium text-brand-primary/60 hover:text-brand-primary transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('why-us')} className="text-base md:text-lg font-medium text-brand-primary/60 hover:text-brand-primary transition-colors">Why Us</button></li>
                <li><button onClick={() => scrollToSection('reviews')} className="text-base md:text-lg font-medium text-brand-primary/60 hover:text-brand-primary transition-colors">Reviews</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-base md:text-lg font-medium text-brand-primary/60 hover:text-brand-primary transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <p className="micro-label mb-4 md:mb-6">OUR SERVICES</p>
              <ul className="space-y-2 md:space-y-4">
                {coreServices.map((s, i) => (
                  <li key={i} className="text-base md:text-lg font-medium text-brand-primary/60">{s.title}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="micro-label mb-4 md:mb-6">CONTACT</p>
              <p className="text-base md:text-lg font-medium text-brand-primary/80 leading-relaxed mb-2 md:mb-4">
                1145, Part I, Scheme No. 114, Indore
              </p>
              <p className="text-base md:text-lg font-medium text-brand-primary/80 leading-relaxed">
                +91 96301 07600
              </p>
            </div>
            <div>
              <p className="micro-label mb-4 md:mb-6">TIMINGS</p>
              <p className="text-base md:text-lg font-medium text-brand-primary/80 leading-relaxed">
                Mon–Sat: 11 AM – 8:30 PM <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          <div className="pt-8 md:pt-12 border-t border-brand-primary/10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
            <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-brand-primary/40">© 2026 DR. BHATI'S DENTAL CLINIC. ALL RIGHTS RESERVED.</p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-brand-primary/40">
              <a href="#" className="hover:text-brand-primary transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-brand-primary transition-colors">TERMS</a>
              <a href="https://wa.me/919630107600" className="hover:text-brand-primary transition-colors">WHATSAPP</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919630107600?text=Hello%20Doctor%2C%20I%20want%20to%20book%20an%20appointment"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 md:w-8 md:h-8" />
      </a>
    </div>
  );
}
