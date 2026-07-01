import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Users, Calendar, MapPin, ChevronRight, Play, 
  CheckCircle2, Shield, Heart, Zap, Cross, Menu, X,
  FileText, Download, UserPlus, LogIn, ArrowRight,
  Medal, Activity, Target, Flame, Globe
} from 'lucide-react';

// Injecting premium fonts and custom CSS for glassmorphism and gradients
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@700;800;900&display=swap');
    
    :root {
      --font-heading: 'Montserrat', sans-serif;
      --font-display: 'Bebas Neue', sans-serif;
      --font-body: 'Inter', sans-serif;
      
      --color-primary: #004e8e;
      --color-primary-light: #0078db;
      --color-accent: #f59e0b; /* Gold/Orange */
      --color-dark: #030712;
      --color-darker: #000000;
    }

    body {
      font-family: var(--font-body);
      background-color: var(--color-darker);
      color: white;
      overflow-x: hidden;
    }
    
    h1, h2, h3, .font-heading { font-family: var(--font-heading); }
    .font-display { font-family: var(--font-display); letter-spacing: 0.05em; }

    .glass-panel {
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .glass-panel-heavy {
      background: rgba(0, 78, 142, 0.1);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border: 1px solid rgba(0, 120, 219, 0.2);
    }

    .text-gradient {
      background: linear-gradient(to right, #ffffff, #a1a1aa);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .text-gradient-gold {
      background: linear-gradient(to right, #fbbf24, #f59e0b);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .text-gradient-blue {
      background: linear-gradient(to right, #60a5fa, #3b82f6);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .mesh-bg {
      background-image: 
        radial-gradient(at 0% 0%, rgba(0, 78, 142, 0.15) 0px, transparent 50%),
        radial-gradient(at 100% 0%, rgba(139, 92, 246, 0.1) 0px, transparent 50%),
        radial-gradient(at 100% 100%, rgba(0, 78, 142, 0.2) 0px, transparent 50%),
        radial-gradient(at 0% 100%, rgba(245, 158, 11, 0.05) 0px, transparent 50%);
    }

    .hide-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .hide-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    /* Custom input styling for dashboard feel */
    input[type="text"], input[type="email"], input[type="number"], select {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      border-radius: 0.5rem;
      padding: 0.75rem 1rem;
      width: 100%;
      transition: all 0.2s ease;
    }
    input:focus, select:focus {
      outline: none;
      border-color: var(--color-primary-light);
      background: rgba(255, 255, 255, 0.08);
    }
    
    /* Apple-like smooth scroll */
    html { scroll-behavior: smooth; }
  `}</style>
);

// Reusable Components
const SectionHeading = ({ title, subtitle, centered = false }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-5xl md:text-7xl mb-4 text-gradient"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-400 text-lg md:text-xl max-w-2xl font-light"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const Button = ({ children, variant = 'primary', icon, onClick, className = '' }) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]",
    gold: "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]",
    glass: "glass-panel hover:bg-white/10 text-white",
    outline: "border border-blue-500/50 hover:bg-blue-500/10 text-blue-400"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("August 29, 2026 07:00:00").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-4 md:gap-8 justify-center md:justify-start mt-8">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="glass-panel w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-2xl mb-2 border-white/10">
            <span className="font-display text-3xl md:text-4xl text-white">{value.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-xs md:text-sm text-gray-400 uppercase tracking-widest">{unit}</span>
        </div>
      ))}
    </div>
  );
};

const Navigation = ({ setView, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', view: 'home' },
    { name: 'Sports', view: 'home', hash: '#sports' },
    { name: 'Sponsors', view: 'home', hash: '#sponsors' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('home')}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-900 rounded-xl flex items-center justify-center border border-blue-400/30">
            <Cross className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-heading font-black text-xl leading-none tracking-tight">CYSF</h1>
            <p className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">United in Sports</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 glass-panel px-6 py-2 rounded-full">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => {
                  setView(link.view);
                  if (link.hash) {
                    setTimeout(() => {
                      document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
          <div className="flex gap-4">
            <Button variant="glass" onClick={() => setView('dashboard')} icon={<LogIn className="w-4 h-4" />}>
              Login
            </Button>
            <Button variant="primary" onClick={() => setView('register')}>
              Register Now
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
             {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => {
                  setView(link.view);
                  setMobileMenuOpen(false);
                }}
                className="text-left text-lg font-medium text-gray-300 py-2 border-b border-white/5"
              >
                {link.name}
              </button>
            ))}
             <Button variant="glass" className="w-full justify-start" onClick={() => { setView('dashboard'); setMobileMenuOpen(false); }}>Login</Button>
             <Button variant="primary" className="w-full" onClick={() => { setView('register'); setMobileMenuOpen(false); }}>Register Now</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const HomeView = ({ setView }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-black to-black"></div>
          {/* Abstract geometric shapes representing sports/motion */}
          <motion.div 
            animate={{ rotate: 360 }} transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -right-[10%] w-[50vw] h-[50vw] rounded-full border border-blue-500/10 border-dashed opacity-50"
          />
          <motion.div 
            animate={{ rotate: -360 }} transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
            className="absolute top-[10%] right-[5%] w-[30vw] h-[30vw] rounded-full border border-yellow-500/10 border-dashed opacity-30"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-blue-500/30 text-blue-400 text-sm font-medium mb-6"
            >
              <Flame className="w-4 h-4 text-yellow-500" />
              Building a Christian Sports Army
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-6xl md:text-8xl leading-[0.9] mb-6 tracking-wide"
            >
              COIMBATORE <br/>
              <span className="text-gradient-blue">CHRISTIAN</span> MEGA <br/>
              SPORTS FEST <span className="text-gradient-gold">2026</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg md:text-xl max-w-xl mb-8 font-light"
            >
              Join hands for Coimbatore's youth in spiritual and sports development. 
              Uniting the body of Christ for His eternal Kingdom.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button variant="primary" icon={<ArrowRight className="w-5 h-5" />} onClick={() => setView('register')}>
                Register Now
              </Button>
              <Button variant="glass" icon={<Shield className="w-5 h-5" />} onClick={() => {
                document.querySelector('#sponsors')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                Become a Sponsor
              </Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12"
            >
              <p className="text-sm text-gray-500 font-medium mb-4 uppercase tracking-widest">Event Commences In</p>
              <CountdownTimer />
            </motion.div>
          </div>

          {/* Right side visual elements */}
          <div className="relative hidden lg:block h-[600px]">
             {/* Using CSS to create a premium abstract visual since we don't have external assets */}
             <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="relative w-full h-full max-w-md"
                >
                  {/* Decorative Cross/Torch abstract */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-blue-600/20 rounded-3xl blur-3xl" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full glass-panel-heavy rounded-3xl overflow-hidden border border-white/10 flex flex-col items-center justify-center p-8">
                     <Cross className="w-32 h-32 text-blue-500/50 mb-8 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                     <div className="text-center">
                        <h3 className="font-display text-3xl tracking-widest mb-2 text-white/90">AUG 29TH 2026</h3>
                        <p className="text-sm text-blue-200/70 font-medium tracking-wide">ST. PAUL'S INSTITUTIONS, TVS NAGAR</p>
                     </div>
                  </div>

                  {/* Floating Stat Cards */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -right-12 top-20 glass-panel p-4 rounded-2xl flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                      <Users className="text-yellow-500" />
                    </div>
                    <div>
                      <div className="font-bold text-xl">1000+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Participants</div>
                    </div>
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity }}
                    className="absolute -left-12 bottom-32 glass-panel p-4 rounded-2xl flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Target className="text-blue-500" />
                    </div>
                    <div>
                      <div className="font-bold text-xl">150+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Churches</div>
                    </div>
                  </motion.div>
                </motion.div>
             </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-24 relative z-10 bg-black/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Target className="w-8 h-8 text-blue-400"/>, title: "Our Mission", desc: "Reach young athletes, prevent negative influences, and unite Christian youth through the power of sports." },
              { icon: <Globe className="w-8 h-8 text-purple-400"/>, title: "Kingdom Impact", desc: "We are not merely organizing a tournament; we are building a movement for holistic development." },
              { icon: <Users className="w-8 h-8 text-yellow-400"/>, title: "Fellowship", desc: "Rivals only on the field, brothers and sisters in Christ beyond it. All denominations welcome." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-3xl hover:bg-white/[0.05] transition-colors"
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Categories */}
      <section id="sports" className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="THE ARENA" 
            subtitle="Five major sporting events designed to test skill, build teamwork, and glorify God. Open to all age categories."
            centered
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Football", type: "League Match", players: "5 + 4 Per Team", price: "₹2999", color: "from-green-500/20 to-emerald-900/20", icon: <Activity className="w-6 h-6"/> },
              { name: "Cricket", type: "Knock-out Match", players: "11 + 3 Per Team", price: "₹2999", color: "from-blue-500/20 to-indigo-900/20", icon: <Target className="w-6 h-6"/> },
              { name: "Volleyball", type: "League Match", players: "6 + 3 Per Team", price: "₹2399", color: "from-orange-500/20 to-red-900/20", icon: <Globe className="w-6 h-6"/> },
              { name: "Basketball", type: "League Match", players: "5 + 3 Per Team", price: "₹2399", color: "from-purple-500/20 to-fuchsia-900/20", icon: <Target className="w-6 h-6"/> },
              { name: "Badminton", type: "League Match", players: "Mixed Dual", price: "₹1399", color: "from-pink-500/20 to-rose-900/20", icon: <Activity className="w-6 h-6"/> },
            ].map((sport, i) => (
              <motion.div 
                key={sport.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative group overflow-hidden rounded-3xl bg-gradient-to-br ${sport.color} border border-white/10 p-8`}
              >
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                  {sport.icon}
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between min-h-[200px]">
                  <div>
                    <h3 className="font-display text-4xl mb-2">{sport.name}</h3>
                    <p className="text-sm font-medium text-gray-300 uppercase tracking-wider mb-4">{sport.type}</p>
                    <ul className="space-y-2 text-gray-400 text-sm">
                      <li className="flex items-center gap-2"><Users className="w-4 h-4"/> {sport.players}</li>
                    </ul>
                  </div>
                  <div className="flex items-end justify-between mt-8">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Entry Fee</p>
                      <p className="text-2xl font-bold text-white">{sport.price}</p>
                    </div>
                    <Button variant="glass" className="py-2 px-4 rounded-xl text-sm" onClick={() => setView('register')}>
                      Register
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section id="sponsors" className="py-32 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <SectionHeading 
                title="PARTNER WITH US" 
                subtitle="Support the vision. Align your brand with the largest Christian sports movement in Coimbatore."
              />
              <Button variant="outline" className="mb-4 whitespace-nowrap" icon={<Download className="w-4 h-4"/>}>
                Sponsorship Brochure
              </Button>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { tier: "Title Sponsor", desc: "Maximum visibility, premium branding, closing ceremony honors.", highlight: true },
                { tier: "Gold Sponsor", desc: "Venue branding, social media priority, kit logo placement." },
                { tier: "Silver Sponsor", desc: "Digital marketing presence, certificate logos." },
                { tier: "Friend of CYSF", desc: "Support the youth ministry with a free-will contribution." },
              ].map((sponsor, i) => (
                <div key={i} className={`p-6 rounded-2xl border ${sponsor.highlight ? 'border-yellow-500/50 bg-yellow-500/5' : 'border-white/10 glass-panel'}`}>
                  <h4 className={`text-xl font-bold mb-3 ${sponsor.highlight ? 'text-yellow-400' : 'text-white'}`}>{sponsor.tier}</h4>
                  <p className="text-sm text-gray-400 mb-6">{sponsor.desc}</p>
                  <button className="text-sm font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1">
                    Learn more <ChevronRight className="w-4 h-4"/>
                  </button>
                </div>
              ))}
           </div>
        </div>
      </section>

       {/* Final CTA */}
       <section className="py-40 relative text-center px-6">
         <div className="absolute inset-0 bg-blue-900/20 blur-[100px] rounded-full w-1/2 h-1/2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />
         <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-6xl md:text-8xl mb-8">ONE CITY. ONE FAITH. ONE KINGDOM.</h2>
            <p className="text-xl text-gray-400 mb-10 font-light">Age is just a number. The trophy is real. Are you ready?</p>
            <Button variant="primary" className="text-lg px-8 py-4" onClick={() => setView('register')}>
              Secure Your Spot Today
            </Button>
         </div>
       </section>
    </div>
  );
};

const RegistrationView = ({ setView }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', church: '', sport: 'Football'
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const steps = [
    { num: 1, title: "Personal Details" },
    { num: 2, title: "Sport Selection" },
    { num: 3, title: "Team / Category" },
    { num: 4, title: "Review" }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 mesh-bg">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <button onClick={() => setView('home')} className="p-2 glass-panel rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
          <h2 className="font-display text-4xl">Registration Portal</h2>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0" />
          <div className="absolute top-1/2 left-0 h-1 bg-blue-500 transition-all duration-500 ease-out z-0" style={{ width: `${((step - 1) / 3) * 100}%` }} />
          
          {steps.map((s) => (
            <div key={s.num} className="relative z-10 flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                step >= s.num ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]' : 'bg-gray-900 text-gray-500 border border-gray-700'
              }`}>
                {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
              </div>
              <span className={`text-xs font-medium hidden md:block ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>{s.title}</span>
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div className="glass-panel-heavy p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-6 text-white">Participant Information</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                      <input type="text" placeholder="John Doe" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                      <input type="email" placeholder="john@example.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}/>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Mobile Number</label>
                      <input type="text" placeholder="+91 98765 43210" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}/>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Church Name</label>
                      <input type="text" placeholder="St. Thomas Church" value={formData.church} onChange={e => setFormData({...formData, church: e.target.value})}/>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold mb-6 text-white">Select Your Sport</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['Football', 'Cricket', 'Basketball', 'Volleyball', 'Badminton', 'Athletics'].map(sport => (
                      <div 
                        key={sport}
                        onClick={() => setFormData({...formData, sport})}
                        className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                          formData.sport === sport 
                          ? 'border-blue-500 bg-blue-500/20 text-white' 
                          : 'border-white/10 hover:border-white/30 text-gray-400 hover:text-white'
                        }`}
                      >
                        <span className="font-medium">{sport}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                   <h3 className="text-2xl font-bold mb-6 text-white">Team Details ({formData.sport})</h3>
                   <div className="p-6 rounded-xl border border-yellow-500/30 bg-yellow-500/5 mb-6">
                      <p className="text-sm text-yellow-200">Note: Captains should register the team first to generate a Team ID. Players can join later using the ID.</p>
                   </div>
                   <div>
                      <label className="block text-sm text-gray-400 mb-2">Registration Type</label>
                      <select className="mb-6">
                        <option>Register as Team Captain (Create New Team)</option>
                        <option>Join Existing Team (I have a Team ID)</option>
                        <option>Individual Registration (Put me in a team)</option>
                      </select>
                   </div>
                   <div>
                      <label className="block text-sm text-gray-400 mb-2">Team Name (If Captain)</label>
                      <input type="text" placeholder="e.g. United Strikers" />
                   </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6 text-center py-8">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-3xl font-display text-white mb-2">Ready to Submit!</h3>
                  <p className="text-gray-400 mb-8 max-w-md mx-auto">Please review your details. Upon submission, you will be redirected to your participant dashboard.</p>
                  
                  <div className="bg-black/30 p-6 rounded-xl text-left max-w-sm mx-auto mb-8 border border-white/5">
                    <div className="flex justify-between mb-2"><span className="text-gray-500">Name:</span> <span className="text-white">{formData.name || 'Not provided'}</span></div>
                    <div className="flex justify-between mb-2"><span className="text-gray-500">Sport:</span> <span className="text-white">{formData.sport}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">Fee:</span> <span className="text-white">To be paid by Captain</span></div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between mt-12 pt-6 border-t border-white/10">
            <Button variant="glass" onClick={prevStep} className={step === 1 ? 'opacity-0 pointer-events-none' : ''}>
              Back
            </Button>
            {step < 4 ? (
              <Button variant="primary" onClick={nextStep}>Continue <ChevronRight className="w-4 h-4"/></Button>
            ) : (
              <Button variant="gold" onClick={() => setView('dashboard')}>Confirm & Complete Registration</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardView = ({ setView }) => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 mesh-bg">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-1">Welcome back, Athlete!</h2>
            <p className="text-gray-400">Manage your registration, team, and fixtures.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="glass" icon={<FileText className="w-4 h-4"/>}>Waiver Form</Button>
            <Button variant="primary" onClick={() => setView('home')}>Logout</Button>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Status Card */}
          <div className="md:col-span-2 glass-panel p-8 rounded-3xl border-l-4 border-l-green-500">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-green-500 mb-1 block">Registration Status</span>
                <h3 className="text-2xl font-bold">Approved & Active</h3>
              </div>
              <div className="bg-green-500/20 p-3 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
              <div><p className="text-sm text-gray-500">CYSF ID</p><p className="font-mono font-bold">CYSF-8829</p></div>
              <div><p className="text-sm text-gray-500">Sport</p><p className="font-bold">Football</p></div>
              <div><p className="text-sm text-gray-500">Role</p><p className="font-bold">Team Captain</p></div>
              <div><p className="text-sm text-gray-500">Team</p><p className="font-bold">Zion Strikers</p></div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="font-bold mb-6 text-lg">Team Management</h3>
            <p className="text-sm text-gray-400 mb-4">You have <span className="text-white font-bold">5/9</span> players registered.</p>
            <div className="w-full bg-black/50 rounded-full h-2 mb-6">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '55%' }}></div>
            </div>
            <Button variant="outline" className="w-full mb-3" icon={<UserPlus className="w-4 h-4"/>}>Invite Players</Button>
            <Button variant="glass" className="w-full text-sm">Copy Join Link</Button>
          </div>

          {/* Schedule/Fixtures */}
          <div className="md:col-span-3 glass-panel p-8 rounded-3xl mt-6">
             <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-xl">Upcoming Fixtures</h3>
               <span className="text-sm text-yellow-500 font-medium">Draw releases Aug 20</span>
             </div>
             
             <div className="bg-black/40 rounded-2xl p-8 text-center border border-white/5">
                <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Fixtures are not generated yet.</p>
                <p className="text-sm text-gray-500 mt-2">Complete your team roster to be included in the final draw.</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'register', 'dashboard'

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  return (
    <>
      <FontStyles />
      <div className="min-h-screen text-white bg-black selection:bg-blue-500/30 selection:text-white">
        
        {/* Navigation is persistent but hidden slightly in dashboard if desired, keeping it simple here */}
        <Navigation setView={setCurrentView} currentView={currentView} />

        <main>
          {currentView === 'home' && <HomeView setView={setCurrentView} />}
          {currentView === 'register' && <RegistrationView setView={setCurrentView} />}
          {currentView === 'dashboard' && <DashboardView setView={setCurrentView} />}
        </main>

        {/* Footer */}
        <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h2 className="font-heading font-black text-2xl mb-4">CYSF</h2>
              <p className="text-gray-400 max-w-sm mb-6">Uniting the Body of Christ Through Sports for His Glory. Building a Christian Sports Army for the Kingdom of God.</p>
              <div className="flex gap-4">
                {/* Social icons placeholders */}
                <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors"><Globe className="w-5 h-5"/></div>
                <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors"><Activity className="w-5 h-5"/></div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><button onClick={() => setCurrentView('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => setCurrentView('register')} className="hover:text-white transition-colors">Registration Portal</button></li>
                <li><button onClick={() => setCurrentView('dashboard')} className="hover:text-white transition-colors">Participant Dashboard</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Contact Info</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>St. Paul's Institutions</li>
                <li>TVS Nagar, Coimbatore</li>
                <li className="text-blue-400 mt-4">+91 94426 40471</li>
                <li className="text-blue-400">christianyouthsportsfoundation@gmail.com</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">© 2026 Christian Youth Sports Foundation. All rights reserved.</p>
            <p className="text-gray-500 text-xs italic">"Give me your hand, come with me and see my zeal for the Lord" - 2 Kings 10:16</p>
          </div>
        </footer>

      </div>
    </>
  );
}