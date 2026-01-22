import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Car, 
  Globe, 
  Wrench, 
  ShoppingBag, 
  Ship, 
  Phone, 
  MessageCircle, 
  ChevronDown, 
  Moon, 
  Sun, 
  Star,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Calendar,
  User,
  Quote,
  Lock,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


// --- DATA CONSTANTS ---

const SUCCESS_STORIES = [
  {
    id: 1,
    title: "The Dream Mercedes from Berlin",
    client: "Mr. Ebenezer Mensah",
    summary: "From a simple inquiry to a luxury sedan at his doorstep in Accra within 6 weeks.",
    fullStory: "Mr. Mensah had always dreamed of owning a 2023 Mercedes-Benz S-Class with specific interior trims unavailable locally. We sourced the vehicle directly from a premium dealership in Berlin. Our team handled the rigorous German inspection, transit insurance, and the complex clearing process at Tema Harbor. Today, he drives his dream car with full peace of mind.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQzfnm3gNLcC9qyWFc5krgjcuguVDdlkKgrg&s",
    date: "Dec 2023"
  },
  {
    id: 2,
    title: "Fleet Restoration Project",
    client: "Transit Logistics Ltd.",
    summary: "Sourcing rare engine parts for 15 heavy-duty trucks from the USA.",
    fullStory: "A local logistics firm faced a crisis when their fleet of American-made trucks stalled due to unavailable parts. Universal Motors stepped in, utilizing our Detroit-based partners to source OEM engines and transmission modules. We expedited air-freight shipping, saving the company thousands in potential downtime losses.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToPbGfJvVgt24xHDrjg4Y0XbzUyKl6t4HraA&s",
    date: "Nov 2023"
  },
  {
    id: 3,
    title: "The South Korean EV Transition",
    client: "Dr. Araba Forson",
    summary: "Helping a family switch to sustainable energy with a Kia EV6 import.",
    fullStory: "Dr. Forson wanted to be an early adopter of electric vehicles. We facilitated the purchase of a Kia EV6 from Seoul, South Korea. Our service included not just the vehicle import, but also the procurement of high-capacity charging stations and coordinating with local technicians for home installation.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUbXGkPVHfSTZSestR70x8INMfikKffgASpQ&s",
    date: "Sept 2023"
  }
];

const CAR_IMAGES = [
  { name: "Mercedes-Benz G63 AMG", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMy4lxz2xD8M0kZP5gFEJ9p6E9E1-NJt3XKg&s" },
  { name: "BMW M5 Competition", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYbuWLAo_9YRAtFZkTkeDtdZfxK5EQS-2Xg&s" },
  { name: "Toyota Land Cruiser 300", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvIXC7_KovHzL03ehSV8XppFQUbZtV6EJw7A&s" },
  { name: "Range Rover Autobiography", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCWTnmeQIhUmN82nhmMIkQtFc6zgniTp9AsA&s" },
  { name: "Audi RS Q8", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNjuULJtOyZ1ZWtoj61daNodv-2mPlb1uINg&s" },
  { name: "Porsche 911 Turbo S", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUYDEhS3xI0aR46ZXqdLPIcuy0mdmkc0MBbw&s" },
];

const SERVICES = [
  {
    title: "Car Sales",
    desc: "Premium new and certified used vehicles from top global brands including Mercedes, BMW, and Toyota.",
    icon: <Car className="w-6 h-6" />,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkRIq3i2x77hWALMuGBlqmzbw1Q2GNe-Ef1g&s"
  },
  {
    title: "Global Import & Export",
    desc: "Seamless shipping logistics from Canada, USA, Germany, and South Korea directly to you.",
    icon: <Globe className="w-6 h-6" />,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYXCM7sjmqimJeGCssemLFCXhPfQ387bwbUQ&s"
  },
  {
    title: "Spare Parts Supply",
    desc: "Genuine OEM parts and aftermarket solutions to keep your vehicle running smoothly.",
    icon: <Wrench className="w-6 h-6" />,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3pleHWvsWvf2DeXejTMK5PU3dbxg4T0NR3A&s"
  },
  {
    title: "Car Accessories",
    desc: "Upgrade your ride with high-end custom mats, lights, sound systems, and rims.",
    icon: <ShoppingBag className="w-6 h-6" />,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4HktyMoar6OA-edxI0GvTh7zRdOkxiPlvPA&s"
  }
];

const REVIEWS = [
  { name: "Kwame Asante", country: "Ghana", text: "Universal Motors made importing my BMW X5 from Germany incredibly easy.", rating: 5 },
  { name: "Sarah Johnson", country: "Liberia", text: "I was looking for specific spare parts. Delivered within 2 weeks.", rating: 5 },
  { name: "David Okafor", country: "Nigeria", text: "Trustworthy dealers. Condition matched the pictures exactly.", rating: 4 }
];

const FAQS_DATA = [
  { question: "Do you ship worldwide?", answer: "Yes, we specialize in global automotive logistics." },
  { question: "Which countries do you import cars from?", answer: "We source primarily from Canada, USA, Germany, and South Korea." },
  { question: "How long does shipping take?", answer: "Typically, it takes 4-8 weeks from North America or Europe." }
];

// --- COMPONENTS ---

const AdminLoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-zinc-900 w-full max-w-md rounded-2xl p-8 shadow-2xl relative border border-gray-200 dark:border-zinc-800"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors">
          <X size={24} />
        </button>
        <div className="flex flex-col items-center mb-8">
          <div className="bg-emerald-600 p-3 rounded-xl mb-4 text-white">
            <Lock size={28} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Login</h2>
          <p className="text-gray-500 text-sm">Secure access for staff only</p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
            <input type="email" placeholder="admin@universalmotors.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input type="password" placeholder="••••••••" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all" />
          </div>
          <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-emerald-600/20">
            Sign In
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = ({ isDark, toggleTheme, onGoHome }) => {
  const scrollToInventory = (e) => {
    e.preventDefault();
    onGoHome();
    setTimeout(() => {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };
  const navigate = useNavigate();

  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={onGoHome}>
            <div className="bg-emerald-600 p-2 rounded-lg">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
              UNIVERSAL <span className="text-emerald-600">MOTORS</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
             
              onClick={() => navigate('/inventory')}
              className="flex bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-lg shadow-emerald-600/20 items-center gap-2 text-sm"
            >
              View Inventory
            </a>

          {/*  <button onClick={toggleTheme} className="p-2.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button> */}
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onNavigateToInventory }) => {
  const navigate = useNavigate();
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop" 
          alt="Premium Car Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent dark:from-black/90 dark:via-black/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-6">
              Your Global <br/>
              <span className="text-emerald-500">Automotive Plug</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed font-light">
              We deal in all things automobile — cars, spare parts, and accessories. 
              Shipping vehicles from Canada, USA, Germany, and South Korea to the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                onClick={() => navigate('/inventory')}
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full shadow-lg shadow-emerald-900/20 transition-all flex items-center justify-center gap-2"
              >
                Browse Cars <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all flex items-center justify-center">
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CarShowcase = ({ onNavigateToInventory }) => {
  const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();
  return (
    <section id="showcase" className="py-20 bg-gray-50 dark:bg-zinc-950 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Latest Arrivals</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Fresh from the port, ready for the road.</p>
        </div>
        <button 
          onClick={() => navigate('/inventory')}
          className="flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors"
        >
          View Full Catalogue <ArrowRight size={20} />
        </button>
      </div>
      <div className="relative flex overflow-hidden" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        <motion.div className="flex gap-6 px-4" animate={{ x: ["0%", "-100%"] }} transition={{ ease: "linear", duration: 80, repeat: Infinity }} style={{ width: "fit-content", animationPlayState: isHovered ? "paused" : "running" }}>
          {[...CAR_IMAGES, ...CAR_IMAGES, ...CAR_IMAGES].map((car, index) => (
            <motion.div key={index} whileHover={{ scale: 1.02 }} className="relative min-w-[280px] md:min-w-[320px] rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
              <div className="h-[200px] w-full relative">
                <img src={car.img} alt={car.name} className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 h-[20%] bg-gradient-to-t from-black/90 to-transparent"></div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-zinc-900 dark:text-white text-lg">{car.name}</h3>
                <p className="text-sm text-emerald-600 mt-1">Available Now</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const SuccessStories = ({ onReadMore }) => {
  return (
    <section id="success" className="py-24 bg-gray-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">Success Stories</h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 gap-10">
          {SUCCESS_STORIES.map((story, index) => (
            <motion.div key={story.id} initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-zinc-800 hover:shadow-2xl transition-all group">
              <div className="p-8 md:p-12 flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 text-emerald-600 font-bold text-sm tracking-widest uppercase">
                  <Calendar size={16} /> {story.date}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-4">{story.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg leading-relaxed">{story.summary}</p>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600"><User size={20} /></div>
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Client: {story.client}</span>
                </div>
                <button onClick={() => onReadMore(story)} className="w-fit flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-zinc-800 text-white rounded-full font-bold hover:bg-emerald-600 transition-colors group">
                  Read Full Journey <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                <img src={story.img} alt={story.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StoryDetails = ({ story, onBack }) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-24 bg-white dark:bg-zinc-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-600 font-bold mb-10 hover:gap-3 transition-all"><ArrowLeft size={20} /> Back to Home</button>
        <div className="relative h-96 w-full rounded-[2.5rem] overflow-hidden mb-12 shadow-2xl">
          <img src={story.img} alt={story.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="absolute bottom-10 left-10 right-10">
             <div className="flex items-center gap-3 text-emerald-400 font-bold mb-4"><Calendar size={18} /> {story.date}</div>
             <h1 className="text-3xl md:text-5xl font-bold text-white">{story.title}</h1>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-8">
            <div className="p-8 bg-gray-50 dark:bg-zinc-900 rounded-3xl border border-gray-100 dark:border-zinc-800 relative">
               <Quote className="absolute top-4 right-4 text-emerald-600/20 w-12 h-12" />
               <p className="text-xl text-zinc-800 dark:text-zinc-200 leading-relaxed italic">{story.fullStory}</p>
            </div>
          </div>
          <div className="bg-emerald-600 p-8 rounded-3xl text-white h-fit">
            <h4 className="font-bold text-xl mb-4">Start your story?</h4>
            <p className="text-emerald-100 text-sm mb-6">Let us source your next vehicle.</p>
            <a href="#contact" onClick={onBack} className="block w-full py-3 bg-white text-emerald-600 text-center font-bold rounded-xl">Contact Now</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 dark:border-zinc-800">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full py-6 flex items-center justify-between text-left group">
        <span className="text-lg font-semibold text-zinc-900 dark:text-white group-hover:text-emerald-600 transition-colors">{question}</span>
        <div className={`p-1 rounded-full transition-all duration-300 ${isOpen ? 'bg-emerald-600 text-white rotate-180' : 'bg-gray-100 dark:bg-zinc-800 text-gray-500'}`}><ChevronDown size={20} /></div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-100 dark:bg-zinc-950 relative overflow-hidden flex items-center justify-center">
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-zinc-900 rounded-[2.5rem] p-10 md:p-20 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Connect With Us</h2>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">Ready to import your dream car? Our team is available 24/7.</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="tel:+233555123456" className="flex items-center justify-center gap-3 bg-white text-zinc-900 px-8 py-4 rounded-xl font-bold text-lg w-full sm:w-auto">
                <Phone className="w-5 h-5" /> Call Us Now
              </motion.a>
              <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="https://wa.me/233555123456" target="_blank" className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold text-lg w-full sm:w-auto">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-zinc-950 text-gray-400 py-16 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-emerald-600 p-1.5 rounded-lg"><Car className="text-white w-5 h-5" /></div>
            <span className="text-lg font-bold text-white">UNIVERSAL <span className="text-emerald-600">MOTORS</span></span>
          </div>
          <p className="text-sm leading-relaxed mb-6">Your trusted partner for global vehicle imports and automotive logistics.</p>
          <div className="flex gap-4">
             <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all"><Facebook size={18} /></a>
             <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all"><Instagram size={18} /></a>
           

             <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">

                <Twitter size={18} />

             </a>

           

             <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">

                <Linkedin size={18} />

             </a>


          </div>
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="#services" className="hover:text-emerald-500 transition-colors">Car Sales</a></li>
            <li><a href="#services" className="hover:text-emerald-500 transition-colors">Import & Export</a></li>
            <li><a href="#services" className="hover:text-emerald-500 transition-colors">Spare Parts</a></li>
            <li><a href="#services" className="hover:text-emerald-500 transition-colors">Shipping Logistics</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Company</h3>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">About Us</a></li>
            <li><a href="#reviews" className="hover:text-emerald-500 transition-colors">Testimonials</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3"><MapPin className="w-5 h-5 text-emerald-500 shrink-0" /> <span>Accra, Ghana.</span></li>
            <li className="flex items-center gap-3"><Phone className="w-5 h-5 text-emerald-500 shrink-0" /> <span>+233 555 123 456</span></li>
            <li className="flex items-center gap-3"><Mail className="w-5 h-5 text-emerald-500 shrink-0" /> <span>sales@universalmotors.com</span></li>
          </ul>
          <div className="mt-8 pt-6 border-t border-zinc-900/50">
             <button 
                onClick={onOpenAdmin}
                className="flex items-center gap-2 text-zinc-500 hover:text-emerald-500 transition-colors text-sm font-medium"
             >
                <Lock size={14} /> Admin Login
             </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-zinc-900 text-center text-sm">
        &copy; {new Date().getFullYear()} Universal Motors. All Rights Reserved.
      </div>
    </footer>
  );
};

function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [view, setView] = useState('home');
  const [activeStory, setActiveStory] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  {/*useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') { setIsDark(true); document.documentElement.classList.add('dark'); }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  }; */}

  const navigateToStory = (story) => { setActiveStory(story); setView('story'); };
  const goHome = () => { setView('home'); setActiveStory(null); };
  


  const scrollToInventory = () => {
    goHome();
    setTimeout(() => {
      document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDark ? 'dark bg-zinc-950' : 'bg-white'}`}>
      <Navbar onGoHome={goHome} />
      
      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Hero onNavigateToInventory={scrollToInventory} />
            <CarShowcase onNavigateToInventory={scrollToInventory} />
            
            <section id="services" className="py-24 bg-white dark:bg-zinc-900 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">What We Do</h2>
                  <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {SERVICES.map((service, index) => (
                    <div key={index} className="flex flex-col md:flex-row overflow-hidden rounded-2xl bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 group transition-all duration-300">
                      <div className="p-8 flex-1 flex flex-col justify-center">
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center mb-4 text-emerald-600">{service.icon}</div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{service.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                      </div>
                      <div className="h-64 md:h-auto md:w-2/5 overflow-hidden">
                        <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <SuccessStories onReadMore={navigateToStory} />
            
            <section id="reviews" className="py-24 bg-emerald-50 dark:bg-zinc-950 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-zinc-900 dark:text-white mb-16">What Our Customers Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {REVIEWS.map((review, index) => (
                    <div key={index} className="bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-lg border dark:border-zinc-800">
                      <div className="flex gap-1 mb-4 text-yellow-400">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} />)}</div>
                      <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{review.text}"</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">{review.name.charAt(0)}</div>
                        <div><h4 className="font-bold text-zinc-900 dark:text-white text-sm">{review.name}</h4><p className="text-xs text-gray-500">{review.country}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="py-24 bg-white dark:bg-zinc-900 transition-colors duration-300">
              <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-zinc-900 dark:text-white mb-16">Common Questions</h2>
                <div className="space-y-2">
                  {FAQS_DATA.map((faq, index) => (
                    <FAQItem key={index} {...faq} />
                  ))}
                </div>
              </div>
            </section>

            <Contact />
          </motion.div>
        ) : (
          <StoryDetails key="details" story={activeStory} onBack={goHome} />
        )}
      </AnimatePresence>
      
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />
      
      <AdminLoginModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </div>
  );
}

export default HomePage;