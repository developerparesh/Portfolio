import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Smartphone, 
  Code2, 
  Layers, 
  Zap, 
  Cpu, 
  Globe, 
  ChevronRight,
  Download,
  Menu,
  X,
  TrendingUp,
  Award,
  Briefcase,
  PlayCircle,
  Instagram,
  Twitter,
  Search,
  Moon,
  Sun,
  CheckCircle2,
  ChevronLeft,
  Phone,
  MessageSquare,
  Calendar
} from "lucide-react";
import { useState, useEffect, createContext, useContext, ReactNode, MouseEvent } from "react";

// --- Contexts ---
const HireMeContext = createContext<{
  isOpen: boolean;
  open: () => void;
  close: () => void;
}>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

const useHireMe = () => useContext(HireMeContext);

const HireMeModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const phoneNumber = "+919081200621";
  const email = "developerparesh.dev@gmail.com";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden p-8 sm:p-10 text-center"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-slate-400" />
            </button>

            <div className="w-20 h-20 bg-android/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-10 h-10 text-android" />
            </div>

            <h2 className="text-3xl font-bold text-android-dark dark:text-white mb-4">Let's Build Something Great!</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              I'm ready to bring your vision to life with expert Android development and AI-powered solutions.
            </p>

            <div className="space-y-4">
              <a 
                href={`tel:${phoneNumber}`}
                className="w-full py-4 bg-android text-android-dark rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-android/20 transition-all"
              >
                <Phone className="w-5 h-5" /> Call Me Now
              </a>
              <a 
                href={`https://wa.me/${phoneNumber.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-green-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-green-500/20 transition-all"
              >
                <MessageSquare className="w-5 h-5" /> WhatsApp Message
              </a>
              <a 
                href={`mailto:${email}`}
                className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                <Mail className="w-5 h-5" /> Send an Email
              </a>
            </div>

            <p className="mt-8 text-xs text-slate-400 font-medium uppercase tracking-widest">
              Available for Full-time & Freelance
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const HireMeProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const open = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <HireMeContext.Provider value={{ isOpen, open, close }}>
      {children}
      <HireMeModal isOpen={isOpen} onClose={close} />
    </HireMeContext.Provider>
  );
};
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

// --- Data ---

const salaryData = [
  { month: "Jan 22", earnings: 8000 },
  { month: "Jun 22", earnings: 10000 },
  { month: "Jan 23", earnings: 12000 },
  { month: "Jun 23", earnings: 15000 },
  { month: "Jan 24", earnings: 18000 },
  { month: "Jun 24", earnings: 21000 },
  { month: "Jan 25", earnings: 24000 },
  { month: "Jun 25", earnings: 26000 },
];

const projects = [
  {
    title: "Frensl App",
    desc: "A social networking platform designed to connect friends with real-time interactions and seamless media sharing.",
    longDesc: "Frensl is a comprehensive social networking solution built with modern Android practices. It focuses on high-performance real-time communication and efficient media handling. The app features a custom-built feed algorithm, real-time chat using WebSockets, and seamless integration with Firebase for authentication and cloud storage.",
    tech: ["Kotlin", "Firebase", "WebSockets", "MVVM"],
    features: ["Real-time Chat", "Media Sharing", "Custom Feed Algorithm", "Push Notifications"],
    screenshots: [
      "https://picsum.photos/seed/frensl1/800/600",
      "https://picsum.photos/seed/frensl2/800/600",
      "https://picsum.photos/seed/frensl3/800/600"
    ],
    image: "https://picsum.photos/seed/app-social/800/600",
    link: "#"
  },
  {
    title: "Smart SMS Manager",
    desc: "An intelligent SMS application with advanced filtering, automated responses, and secure cloud backup.",
    longDesc: "This application redefines the SMS experience by leveraging local machine learning for intelligent message categorization. It automatically filters spam, organizes transactional messages, and provides a clean, ad-free interface. Built with Room DB for lightning-fast local storage and WorkManager for reliable background tasks.",
    tech: ["Kotlin", "Room DB", "WorkManager", "Material 3"],
    features: ["AI Spam Filtering", "Auto-Responses", "Cloud Backup", "Dark Theme Support"],
    screenshots: [
      "https://picsum.photos/seed/sms1/800/600",
      "https://picsum.photos/seed/sms2/800/600"
    ],
    image: "https://picsum.photos/seed/app-sms/800/600",
    link: "#"
  },
  {
    title: "UPI Sound Box",
    desc: "A specialized fintech solution for instant payment voice notifications, integrating with UPI gateways and IoT hardware.",
    longDesc: "The UPI Sound Box is a critical tool for merchants, providing instant audio confirmation for digital payments. It interfaces directly with UPI payment gateways and communicates with custom IoT hardware via MQTT. The app ensures 99.9% uptime for notifications even in low-connectivity areas.",
    tech: ["Java/Kotlin", "MQTT", "Retrofit", "Custom Audio Engine"],
    features: ["Instant Voice Alerts", "Multi-language Support", "Offline Notification Queue", "Merchant Dashboard"],
    screenshots: [
      "https://picsum.photos/seed/upi1/800/600",
      "https://picsum.photos/seed/upi2/800/600"
    ],
    image: "https://picsum.photos/seed/app-payment/800/600",
    link: "#"
  },
  {
    title: "Advanced Photo Editor",
    desc: "Professional-grade image processing app with AI-powered filters, layer support, and high-res export.",
    longDesc: "Built using the Android NDK and OpenGL ES, this photo editor provides desktop-class performance on mobile devices. It supports non-destructive editing, custom shaders for unique filters, and advanced layer management. The AI engine handles automatic background removal and object retouching.",
    tech: ["C++ (NDK)", "OpenGL ES", "Kotlin", "Coroutines"],
    features: ["Layer-based Editing", "AI Filter Engine", "RAW Image Support", "High-res Export"],
    screenshots: [
      "https://picsum.photos/seed/photo1/800/600",
      "https://picsum.photos/seed/photo2/800/600"
    ],
    image: "https://picsum.photos/seed/app-photo/800/600",
    link: "#"
  },
  {
    title: "Real-time GPS Tracker",
    desc: "High-precision location tracking app with geofencing, history playback, and real-time alerts.",
    longDesc: "A robust tracking solution designed for both personal and fleet management. It utilizes Google Maps API for precise visualization and Firebase Realtime Database for instantaneous updates. Features include custom geofence creation, speed alerts, and detailed route history for up to 30 days.",
    tech: ["Kotlin", "Google Maps API", "Firebase", "Foreground Services"],
    features: ["Live Tracking", "Geofencing", "Route History", "Battery Optimization"],
    screenshots: [
      "https://picsum.photos/seed/gps1/800/600",
      "https://picsum.photos/seed/gps2/800/600"
    ],
    image: "https://picsum.photos/seed/app-gps/800/600",
    link: "#"
  },
  {
    title: "Live TV Streaming",
    desc: "Seamless video streaming application supporting multiple protocols and high-definition playback.",
    longDesc: "This streaming platform is optimized for low-latency live broadcasts. It leverages ExoPlayer for high-performance video rendering and supports adaptive bitrate streaming (HLS/DASH). The backend integration ensures smooth content delivery across various network conditions.",
    tech: ["ExoPlayer", "HLS/DASH", "Kotlin", "Retrofit"],
    features: ["4K Streaming Support", "Adaptive Bitrate", "EPG Integration", "Chromecast Support"],
    screenshots: [
      "https://picsum.photos/seed/tv1/800/600",
      "https://picsum.photos/seed/tv2/800/600"
    ],
    image: "https://picsum.photos/seed/app-tv/800/600",
    link: "#"
  },
  {
    title: "AI Chat Assistant",
    desc: "Intelligent conversational agent powered by advanced LLMs for task automation and information retrieval.",
    longDesc: "A cutting-edge AI assistant that integrates with multiple LLM providers. It features context-aware conversations, document analysis capabilities, and custom tool integration. Built with a focus on privacy and speed, utilizing local vector databases for efficient knowledge retrieval.",
    tech: ["Kotlin", "Gemini API", "OpenAI API", "Vector DB"],
    features: ["Multi-model Support", "Document Analysis", "Voice Interaction", "Custom Personas"],
    screenshots: [
      "https://picsum.photos/seed/ai1/800/600",
      "https://picsum.photos/seed/ai2/800/600"
    ],
    image: "https://picsum.photos/seed/app-ai/800/600",
    link: "#"
  },
  {
    title: "QR Menu Restaurant",
    desc: "Digital menu solution for restaurants with instant ordering, payment integration, and real-time updates.",
    longDesc: "A complete ecosystem for modern dining. Customers can scan QR codes to view menus, place orders, and pay directly from their phones. The staff dashboard provides real-time order management and inventory tracking, significantly improving operational efficiency.",
    tech: ["Kotlin", "QR Scanning", "Firebase", "Stripe"],
    features: ["Contactless Ordering", "Digital Payments", "Real-time Order Tracking", "Inventory Management"],
    screenshots: [
      "https://picsum.photos/seed/qr1/800/600",
      "https://picsum.photos/seed/qr2/800/600"
    ],
    image: "https://picsum.photos/seed/app-qr/800/600",
    link: "#"
  },
  {
    title: "Smart Parking & EV Charging",
    desc: "Comprehensive solution for finding and booking parking spots and electric vehicle charging stations.",
    longDesc: "An all-in-one urban mobility app. It helps users locate available parking and charging stations in real-time. The app integrates with IoT sensors for accurate occupancy data and provides seamless payment options for both parking and electricity usage.",
    tech: ["Kotlin", "Maps SDK", "IoT Integration", "Payment Gateway"],
    features: ["Real-time Occupancy", "Station Booking", "EV Status Monitoring", "In-app Payments"],
    screenshots: [
      "https://picsum.photos/seed/parking1/800/600",
      "https://picsum.photos/seed/parking2/800/600"
    ],
    image: "https://picsum.photos/seed/app-parking/800/600",
    link: "#"
  },
  {
    title: "Trip Expenses Manager",
    desc: "Efficient tool for tracking and splitting travel costs among groups with multi-currency support.",
    longDesc: "Designed for travelers, this app simplifies group expense management. It handles complex splits, multiple currencies with real-time exchange rates, and provides detailed spending analytics. The offline-first approach ensures it works even in remote travel destinations.",
    tech: ["Kotlin", "Room DB", "DataStore", "Charts"],
    features: ["Group Bill Splitting", "Multi-currency Support", "Spending Analytics", "Offline Mode"],
    screenshots: [
      "https://picsum.photos/seed/trip1/800/600",
      "https://picsum.photos/seed/trip2/800/600"
    ],
    image: "https://picsum.photos/seed/app-trip/800/600",
    link: "#"
  },
  {
    title: "Website Chat Bot",
    desc: "Customizable customer support chatbot for websites with automated ticketing and live agent handoff.",
    longDesc: "A versatile chatbot solution that can be integrated into any website. It uses natural language processing to handle common queries and seamlessly transitions to live agents for complex issues. The dashboard offers deep analytics on customer satisfaction and response times.",
    tech: ["Kotlin", "WebSockets", "Node.js", "Firebase"],
    features: ["NLP Query Handling", "Live Agent Handoff", "Analytics Dashboard", "Custom Branding"],
    screenshots: [
      "https://picsum.photos/seed/bot1/800/600",
      "https://picsum.photos/seed/bot2/800/600"
    ],
    image: "https://picsum.photos/seed/app-bot/800/600",
    link: "#"
  },
  {
    title: "LipSync Video Editor",
    desc: "Creative video editing tool specialized in perfectly syncing audio with lip movements using AI.",
    longDesc: "An innovative tool for content creators. It uses AI models to analyze facial movements and automatically syncs them with any audio track. The app includes professional editing features like trimming, color correction, and high-quality audio processing.",
    tech: ["FFmpeg", "MediaCodec", "Kotlin", "AI Models"],
    features: ["AI LipSync Engine", "Pro Video Editing", "Audio Enhancement", "Social Media Export"],
    screenshots: [
      "https://picsum.photos/seed/lipsync1/800/600",
      "https://picsum.photos/seed/lipsync2/800/600"
    ],
    image: "https://picsum.photos/seed/app-lipsync/800/600",
    link: "#"
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const { open: openHireMe } = useHireMe();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Check system preference
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Growth", href: "#growth" },
    { name: "Contact", href: "#contact" },
  ];

  const phoneNumber = "+919081200621";

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-android rounded-xl flex items-center justify-center shadow-lg shadow-android/20">
            <Smartphone className="text-white dark:text-android-dark w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight text-android-dark dark:text-white">Paresh.Dev</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-android transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-android transition-all"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <motion.button
            onClick={openHireMe}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-android-dark dark:bg-android text-white dark:text-android-dark px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-md"
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:flex items-center gap-4 md:hidden">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 dark:text-slate-400">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-slate-600 dark:text-slate-400 hover:text-android"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { setIsOpen(false); openHireMe(); }}
            className="bg-android text-android-dark py-3 rounded-xl font-bold text-center"
          >
            Hire Me
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { open: openHireMe } = useHireMe();
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden dark:bg-slate-950">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-android/5 dark:bg-android/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-android/10 text-android text-xs font-bold uppercase tracking-wider mb-6">
              <Award className="w-3 h-3" />
              3+ Years of Professional Experience
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-android-dark dark:text-white leading-tight mb-6">
              Paresh Chauhan <br />
              <span className="text-android">Expert Android</span> Developer.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
              I build high-performance mobile apps and websites using AI and modern tools, delivering expert solutions within your budget. Specializing in Kotlin, Java, and scalable architectures.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-android text-android-dark px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-android/20 transition-all flex items-center gap-2">
                View Projects <ChevronRight className="w-5 h-5" />
              </a>
              <button 
                onClick={openHireMe}
                className="bg-android-dark text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-android-dark/20 transition-all flex items-center gap-2"
              >
                Hire Me <Briefcase className="w-5 h-5" />
              </button>
              <a 
                href="/cv.html" 
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('view_cv_clicked')}
                className="bg-white dark:bg-slate-900 text-android-dark dark:text-white border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-lg transition-all flex items-center gap-2"
              >
                View CV <Download className="w-5 h-5" />
              </a>
              <div className="flex items-center gap-3 px-4">
                <a href="https://github.com/developerparesh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 dark:text-white rounded-xl shadow-sm hover:shadow-md hover:text-android transition-all border border-transparent dark:border-slate-800">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com/in/developerparesh" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 dark:text-white rounded-xl shadow-sm hover:shadow-md hover:text-android transition-all border border-transparent dark:border-slate-800">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.google.com/search?sca_esv=9d94c3cbcada27af&sxsrf=ANbL-n6Iqn93LGrA8Ll5EklE_nJjWt7vqg%3A1775201355300&q=developer%20Paresh&stick=H4sIAAAAAAAAAONgU1IxqEhJTjM1SU0yMTc1MjJKNbUyqDCzSDVINTFIMzcwNki1MDZdxCqQklqWmpNfkFqkEJBYlFqcAQBASk9tOwAAAA&mat=CWHl6Jeb6rux&ved=2ahUKEwixzr-xlNGTAxX01zgGHZC2EJkQrMcEegQIExAC" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 dark:text-white rounded-xl shadow-sm hover:shadow-md hover:text-android transition-all border border-transparent dark:border-slate-800">
                  <Search className="w-5 h-5" />
                </a>
                <a href="https://instagram.com/pareshchauhan.dev" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 dark:text-white rounded-xl shadow-sm hover:shadow-md hover:text-android transition-all border border-transparent dark:border-slate-800">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white dark:bg-slate-900 p-4 rounded-[3rem] shadow-2xl shadow-slate-200 dark:shadow-none border border-slate-100 dark:border-slate-800 max-w-sm mx-auto">
              <img 
                src="/profile.png" 
                alt="Paresh Chauhan" 
                className="rounded-[2.5rem] w-full h-auto object-cover hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-12 top-1/4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl border border-slate-50 dark:border-slate-800 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-android/10 rounded-lg flex items-center justify-center">
                  <PlayCircle className="text-android w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Completed</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white">30+ Projects</p>
                </div>
              </motion.div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-slate-200 dark:border-slate-800 rounded-full -z-10 opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="/profile.png" 
                alt="About Paresh" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-android rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-android/10 text-android text-xs font-bold uppercase tracking-wider mb-6">
              <Briefcase className="w-3 h-3" />
              About Me
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-android-dark dark:text-white mb-6">Passionate Android Developer with a Vision</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 leading-relaxed">
              I am a dedicated Android Developer with over 3 years of experience in building high-quality, user-centric mobile applications. My journey began with a curiosity for how mobile apps work, which quickly turned into a professional career.
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              I specialize in Kotlin and Java, and I am deeply committed to writing clean, maintainable code using modern architectures like MVVM and Clean Architecture. My goal is to create seamless mobile experiences that solve real-world problems.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-extrabold text-android mb-1">30+</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-android mb-1">3+</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Years Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SalaryGrowth = () => {
  return (
    <section id="growth" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-6">
              <TrendingUp className="w-3 h-3" />
              Career Trajectory
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold text-android-dark dark:text-white mb-6">Professional Growth & Earnings</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              My journey from a fresher to an expert freelancer is reflected in the value I deliver. This chart visualizes my monthly earnings growth from 8k to 26k over the last 3+ years.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-400 uppercase mb-2">Experience</p>
                <p className="text-3xl font-extrabold text-android-dark dark:text-white">3+ Years</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-400 uppercase mb-2">Projects</p>
                <p className="text-3xl font-extrabold text-android-dark dark:text-white">30+ Done</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-800 h-[400px]"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-android-dark dark:text-white">Monthly Earnings (INR)</h3>
              <span className="text-android font-bold">8k → 26k</span>
            </div>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={salaryData}>
                <defs>
                  <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3DDC84" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3DDC84" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px 16px',
                    backgroundColor: '#073042'
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Monthly Earnings']}
                  itemStyle={{ fontWeight: 700, color: '#3DDC84' }}
                  labelStyle={{ color: '#94a3b8', marginBottom: '4px', fontSize: '10px', fontWeight: 800, textTransform: 'uppercase' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="earnings" 
                  stroke="#3DDC84" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorEarnings)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      skills: ["Kotlin", "Java", "XML Layouts", "Material Design 3", "Android SDK"]
    },
    {
      title: "Architecture & Logic",
      icon: <Cpu className="w-6 h-6" />,
      skills: ["MVVM", "Clean Architecture", "Coroutines & Flow", "WorkManager"]
    },
    {
      title: "Data & Networking",
      icon: <Globe className="w-6 h-6" />,
      skills: ["Retrofit", "Room DB", "Firebase", "Google Cloud", "MQTT/WebSockets"]
    },
    {
      title: "Tools & DevOps",
      icon: <Zap className="w-6 h-6" />,
      skills: ["Git/GitHub", "CI/CD", "Play Store Deployment", "Unit Testing", "Android NDK"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-android-dark dark:text-white mb-4">Technical Expertise</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Leveraging robust Android technologies to build production-grade applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:border-android/30 hover:shadow-lg hover:shadow-android/5 transition-all group"
            >
              <div className="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-android group-hover:text-white transition-colors">
                <div className="text-android group-hover:text-white">{category.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-android-dark dark:text-white mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-900 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FALLBACK_IMAGE = "https://picsum.photos/seed/android-dev/800/600";

// --- Analytics Service ---
const trackEvent = (eventName: string, properties: any = {}) => {
  console.log(`[Analytics] ${eventName}`, {
    ...properties,
    timestamp: new Date().toISOString(),
    url: window.location.href
  });
  // Here you would typically call your analytics provider's SDK
  // e.g., mixpanel.track(eventName, properties);
};

const ProjectModal = ({ project, isOpen, onClose }: { project: any, isOpen: boolean, onClose: () => void }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { open: openHireMe } = useHireMe();

  if (!project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.screenshots.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
  };

  const handleViewLive = (e: MouseEvent) => {
    e.preventDefault();
    trackEvent('view_live_clicked_trigger_hire_me', { project: project.title });
    openHireMe();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-white/10 hover:bg-white/20 dark:bg-slate-800/50 dark:hover:bg-slate-800 backdrop-blur-md rounded-full text-slate-800 dark:text-white transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="overflow-y-auto">
              {/* Header Image */}
              <div className="relative h-64 sm:h-80 w-full">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h2 className="text-3xl sm:text-4xl font-bold text-android-dark dark:text-white mb-2">{project.title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t: string) => (
                      <span key={t} className="px-3 py-1 bg-android text-android-dark text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-12">
                <div className="grid lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-2">
                    <h3 className="text-xl font-bold text-android-dark dark:text-white mb-4">About the Project</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                      {project.longDesc}
                    </p>

                    <h3 className="text-xl font-bold text-android-dark dark:text-white mb-4">Key Features</h3>
                    <div className="grid sm:grid-cols-2 gap-4 mb-8">
                      {project.features.map((feature: string) => (
                        <div key={feature} className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <CheckCircle2 className="w-5 h-5 text-android shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold text-android-dark dark:text-white mb-4">Screenshots</h3>
                      <div className="relative group/carousel">
                        <div className="rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 aspect-video relative">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={currentImageIndex}
                              src={project.screenshots[currentImageIndex]}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.3 }}
                              className="w-full h-full object-cover"
                            />
                          </AnimatePresence>
                          
                          {project.screenshots.length > 1 && (
                            <>
                              <button 
                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                                {project.screenshots.map((_: any, i: number) => (
                                  <div 
                                    key={i} 
                                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImageIndex ? 'bg-android w-3' : 'bg-white/50'}`} 
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={handleViewLive}
                      className="w-full py-4 bg-android text-android-dark rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-android/20 transition-all"
                    >
                      View Live Project <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const allTechs = ["All", ...new Set(projects.flatMap(p => p.tech))];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.tech.includes(filter));

  const openModal = (project: any) => {
    trackEvent('project_card_clicked', { project: project.title });
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
    trackEvent('modal_viewed', { project: project.title });
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl lg:text-5xl font-bold text-android-dark dark:text-white mb-4">Featured Work</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl">
              A showcase of my recent Android applications, including social, utility, and fintech solutions.
            </p>
          </div>
          <button 
            onClick={() => trackEvent('view_play_store_clicked')}
            className="text-android font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View Play Store <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-12">
          {allTechs.map((tech) => (
            <motion.button
              key={tech}
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -2 }}
              onClick={() => {
                setFilter(tech);
                trackEvent('filter_changed', { filter: tech });
              }}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                filter === tech 
                  ? "bg-android text-android-dark shadow-lg shadow-android/20" 
                  : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {tech}
            </motion.button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02, 
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" 
                }}
                onClick={() => openModal(project)}
                transition={{ duration: 0.3 }}
                className="bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden shadow-sm transition-all group flex flex-col lg:flex-row border border-transparent dark:border-slate-800 cursor-pointer"
              >
                <div className="relative lg:w-1/2 h-64 lg:h-auto overflow-hidden">
                  <img 
                    src={project.image || FALLBACK_IMAGE} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                  />
                  <div className="absolute inset-0 bg-android/0 group-hover:bg-android/10 transition-colors duration-500" />
                </div>
                <div className="p-8 lg:w-1/2 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-android-dark dark:text-white mb-2 group-hover:text-android transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map(t => (
                      <span 
                        key={t} 
                        className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-slate-200 dark:border-slate-700 group-hover:border-android/30 group-hover:bg-android/5 group-hover:text-android transition-all duration-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {project.desc}
                  </p>
                  <div className="text-android-dark dark:text-android font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    View Details <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      company: "Freelancing",
      role: "Expert Android Consultant",
      period: "2024 - Present",
      desc: "Completed 30+ high-quality Android projects for diverse clients worldwide. Specialized in custom app development, API integrations, and publishing to Google Play."
    },
    {
      company: "Androtech Solution",
      role: "Android Developer (Fresher)",
      period: "2022 - 2023",
      desc: "Started professional journey as a fresher. Developed core Android skills, worked on multiple client projects, and mastered the Android SDK."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-android-dark dark:text-white mb-4">Professional Journey</h2>
          <p className="text-slate-500 dark:text-slate-400">My evolution from a fresher to an expert freelancer.</p>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 border-l-2 border-slate-100 dark:border-slate-800"
            >
              <div className="absolute left-[-9px] top-0 w-4 h-4 bg-android rounded-full border-4 border-white dark:border-slate-900 shadow-sm" />
              <div className="mb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-android-dark dark:text-white">{exp.role}</h3>
                <span className="text-sm font-bold text-android bg-android/5 px-3 py-1 rounded-full">{exp.period}</span>
              </div>
              <p className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">{exp.company}</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-android-dark dark:bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-android/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Let's build your next <span className="text-android">big idea</span>.
            </h2>
            <p className="text-slate-400 text-lg mb-12 max-w-lg">
              I'm available for freelance projects and full-time opportunities. Let's connect and discuss how I can help you build a world-class Android app.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                  <Mail className="text-android w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Email</p>
                  <p className="text-xl font-bold">developerparesh.dev@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center">
                  <Smartphone className="text-android w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Phone</p>
                  <p className="text-xl font-bold">+91 9081200621</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm p-8 lg:p-12 rounded-[3rem] border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-android transition-colors" placeholder="Paresh Chauhan" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-android transition-colors" placeholder="paresh@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-android transition-colors" placeholder="I want to build an app..."></textarea>
              </div>
              <button className="w-full bg-android text-android-dark py-5 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-android/20 transition-all">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 bg-android-dark dark:bg-slate-950 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl mx-auto">
          <h3 className="text-2xl lg:text-4xl font-bold text-white mb-4 leading-tight">
            I'm building all apps and websites using AI and modern tools.
          </h3>
          <p className="text-android text-xl lg:text-2xl font-bold mb-6">
            I am developing apps and websites in your budget.
          </p>
          <p className="text-slate-400 text-lg">
            If you are looking for a developer who delivers high-quality results efficiently, let's connect! 
            If my current salary growth fits your budget, feel free to call me.
          </p>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-6">
          <Smartphone className="text-android w-6 h-6" />
          <span className="font-bold text-xl text-white">Paresh.Dev</span>
        </div>
        <div className="flex justify-center gap-6 mb-8">
          <a href="https://github.com/developerparesh" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><Github /></a>
          <a href="https://linkedin.com/in/developerparesh" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><Linkedin /></a>
          <a href="https://www.google.com/search?sca_esv=9d94c3cbcada27af&sxsrf=ANbL-n6Iqn93LGrA8Ll5EklE_nJjWt7vqg%3A1775201355300&q=developer%20Paresh&stick=H4sIAAAAAAAAAONgU1IxqEhJTjM1SU0yMTc1MjJKNbUyqDCzSDVINTFIMzcwNki1MDZdxCqQklqWmpNfkFqkEJBYlFqcAQBASk9tOwAAAA&mat=CWHl6Jeb6rux&ved=2ahUKEwixzr-xlNGTAxX01zgGHZC2EJkQrMcEegQIExAC" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><Search /></a>
          <a href="https://instagram.com/pareshchauhan.dev" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors"><Instagram /></a>
        </div>
        <p className="text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} Paresh Chauhan. Expert Android Developer.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <HireMeProvider>
      <div className="min-h-screen selection:bg-android selection:text-android-dark dark:bg-slate-950 transition-colors duration-300">
        <motion.div className="fixed top-0 left-0 right-0 h-1 bg-android z-[60] origin-left" style={{ scaleX }} />
        
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <SalaryGrowth />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />

        {/* Floating Hire Me Button */}
        <FloatingHireMe />
      </div>
    </HireMeProvider>
  );
}

const FloatingHireMe = () => {
  const { open } = useHireMe();
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={open}
      className="fixed bottom-8 right-8 z-[50] bg-android text-android-dark p-4 rounded-2xl shadow-2xl shadow-android/40 flex items-center gap-2 font-bold group"
    >
      <Briefcase className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
        Hire Me
      </span>
    </motion.button>
  );
};
