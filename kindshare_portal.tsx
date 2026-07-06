import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  BookOpen, 
  Shirt, 
  Laptop, 
  Apple, 
  Package, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  Menu, 
  MapPin, 
  Phone, 
  Camera,
  Truck,
  Users,
  Sparkles
} from 'lucide-react';

// --- Custom Animations ---
// We inject a small style block for custom keyframes that make the UI pop
const CustomStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-15px); }
    }
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    @keyframes fade-in-up {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    
    .glass-panel {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.6);
    }

    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #cbd5e1;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #94a3b8;
    }
  `}} />
);

// --- Main Application Component ---
export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

  // Categories Data
  const categories = [
    { id: 'clothes', name: 'Clothes', icon: <Shirt size={32} />, color: 'bg-blue-100 text-blue-600', desc: 'Gently used clothing for all ages.' },
    { id: 'books', name: 'Books', icon: <BookOpen size={32} />, color: 'bg-amber-100 text-amber-600', desc: 'Educational and story books.' },
    { id: 'food', name: 'Food', icon: <Apple size={32} />, color: 'bg-green-100 text-green-600', desc: 'Packaged and non-perishable food.' },
    { id: 'electronics', name: 'Electronics', icon: <Laptop size={32} />, color: 'bg-purple-100 text-purple-600', desc: 'Working gadgets and computers.' },
    { id: 'toys', name: 'Toys', icon: <Heart size={32} />, color: 'bg-pink-100 text-pink-600', desc: 'Soft toys, board games, and puzzles.' },
    { id: 'others', name: 'Others', icon: <Package size={32} />, color: 'bg-teal-100 text-teal-600', desc: 'Utensils, blankets, and miscellaneous.' },
  ];

  // How It Works Data
  const steps = [
    { icon: <Package size={24} />, title: "1. Pack Your Items", desc: "Gather the items you want to donate and pack them securely." },
    { icon: <Truck size={24} />, title: "2. Schedule Pickup", desc: "Fill out the form to let us know where to collect the items from." },
    { icon: <Users size={24} />, title: "3. We Deliver", desc: "Our volunteers will distribute your items to those in need." }
  ];

  const handleDonateClick = (categoryName = 'General') => {
    setSelectedCategory(categoryName);
    setIsModalOpen(true);
    setFormStatus('idle');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') setIsModalOpen(false); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-800 scroll-smooth selection:bg-teal-200 selection:text-teal-900 relative">
      <CustomStyles />
      
      {/* Subtle global background gradient */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-50 via-slate-50 to-emerald-50 -z-20"></div>
      
      {/* Floating Navigation */}
      <nav className="fixed top-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[calc(100%-2rem)] max-w-7xl z-40 glass-panel rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300">
        <div className="px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer gap-3 group">
              <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 p-2.5 rounded-2xl group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-teal-500/30">
                <Heart className="h-6 w-6 text-white fill-white/20" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
                KindShare
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-slate-600 hover:text-teal-600 font-semibold transition-colors">How it Works</a>
              <a href="#categories" className="text-slate-600 hover:text-teal-600 font-semibold transition-colors">Categories</a>
              <a href="#impact" className="text-slate-600 hover:text-teal-600 font-semibold transition-colors">Our Impact</a>
              <button 
                onClick={() => handleDonateClick()}
                className="bg-slate-900 hover:bg-teal-700 text-white px-7 py-3 rounded-full font-bold shadow-lg shadow-slate-900/20 hover:shadow-teal-700/30 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                Donate Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="text-slate-600 hover:text-teal-600 p-2 focus:outline-none bg-white rounded-full shadow-sm"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-24 left-0 w-full glass-panel border border-white rounded-3xl shadow-xl animate-fade-in-up overflow-hidden">
            <div className="px-4 py-6 flex flex-col items-center text-center gap-2">
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="block w-full py-3 text-lg font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 rounded-2xl transition-colors">How it Works</a>
              <a href="#categories" onClick={() => setIsMenuOpen(false)} className="block w-full py-3 text-lg font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 rounded-2xl transition-colors">Categories</a>
              <a href="#impact" onClick={() => setIsMenuOpen(false)} className="block w-full py-3 text-lg font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 rounded-2xl transition-colors">Our Impact</a>
              <button 
                onClick={() => { handleDonateClick(); setIsMenuOpen(false); }}
                className="w-full mt-4 bg-teal-600 text-white px-6 py-4 rounded-2xl font-bold shadow-md active:scale-95 transition-transform"
              >
                Donate Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
            
            {/* Text Content */}
            <div className="text-center lg:text-left animate-fade-in-up z-10">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-teal-100 shadow-sm text-teal-700 font-semibold mb-8 text-sm">
                <Sparkles size={16} className="text-teal-500" />
                <span>Join 10,000+ happy donors today</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                Share What You Can, <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">
                  Change a Life.
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Your unused clothes, books, and household items can bring hope and joy to someone in need. Donating is free, fast, and effortless. We pick it up right from your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => handleDonateClick()}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-teal-600/20 flex items-center justify-center gap-2 hover:-translate-y-1 transition-all duration-300"
                >
                  Start Donating <ArrowRight size={20} />
                </button>
                <a 
                  href="#how-it-works"
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                >
                  How it Works
                </a>
              </div>
            </div>

            {/* Redesigned Contextual Graphic Area */}
            <div className="relative hidden lg:block animate-fade-in-up delay-200 z-10">
              <div className="relative w-full max-w-lg mx-auto aspect-square">
                
                {/* Background decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-teal-200/40 to-emerald-200/40 blur-[80px] -z-10 rounded-full"></div>
                
                {/* Central Main Card */}
                <div className="absolute inset-0 bg-white rounded-[3rem] shadow-[0_20px_50px_rgb(0,0,0,0.05)] border border-white p-8 flex flex-col items-center justify-center animate-float z-20">
                  <div className="w-24 h-24 bg-gradient-to-tr from-teal-400 to-emerald-400 rounded-[2rem] flex items-center justify-center shadow-xl shadow-teal-500/30 mb-8 text-white relative">
                    <Heart size={48} className="fill-white/20" />
                    <Sparkles size={20} className="absolute -top-2 -right-2 text-amber-300 animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-extrabold text-slate-800 mb-2 tracking-tight">Small Acts.</h3>
                  <h3 className="text-3xl font-extrabold text-teal-600 tracking-tight">Big Impact.</h3>
                </div>
                
                {/* Floating Element 1 (Clothes context) */}
                <div className="absolute -left-12 top-20 glass-panel p-4 rounded-2xl shadow-xl shadow-slate-200/50 flex items-center gap-4 z-10 animate-float delay-100">
                  <div className="bg-blue-100/80 p-3 rounded-xl text-blue-600"><Shirt size={24}/></div>
                  <div className="pr-2">
                    <p className="font-bold text-slate-800 text-sm">Clothes Donated</p>
                    <p className="text-xs font-semibold text-teal-600">+12 this week</p>
                  </div>
                </div>

                {/* Floating Element 2 (Success context) */}
                <div className="absolute -right-12 bottom-24 glass-panel p-4 rounded-2xl shadow-xl shadow-slate-200/50 flex items-center gap-4 z-30 animate-float delay-300">
                  <div className="bg-emerald-100/80 p-3 rounded-xl text-emerald-600"><CheckCircle2 size={24}/></div>
                  <div className="pr-2">
                    <p className="font-bold text-slate-800 text-sm">Pickup Scheduled</p>
                    <p className="text-xs font-semibold text-slate-500">Today, 2:00 PM</p>
                  </div>
                </div>

              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">How <span className="text-teal-600">KindShare</span> Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">Three simple steps to make a difference in someone's life.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 md:gap-8 relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1 bg-slate-100 rounded-full z-0 overflow-hidden">
               <div className="w-full h-full bg-gradient-to-r from-teal-200 via-emerald-300 to-teal-200 opacity-50"></div>
            </div>
            
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 flex flex-col items-center text-center group animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="w-24 h-24 rounded-3xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex items-center justify-center text-teal-600 mb-8 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] transition-all duration-300 relative">
                  {/* Decorative background glow on hover */}
                  <div className="absolute inset-0 bg-teal-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section (Redesigned with glass/glow effects) */}
      <section id="categories" className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">What You Can <span className="text-teal-600">Donate</span></h2>
              <p className="text-slate-600 text-lg">Select a category below to start your donation. Every item counts.</p>
            </div>
            <button 
              onClick={() => handleDonateClick()}
              className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold shadow-sm flex items-center gap-2 hover:bg-slate-50 hover:-translate-y-0.5 transition-all"
            >
              Donate Other Items <ArrowRight size={20} className="text-teal-600" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, index) => (
              <div 
                key={cat.id} 
                onClick={() => handleDonateClick(cat.name)}
                className="group relative bg-white rounded-[2rem] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Soft background glow tied to category color */}
                <div className={`absolute -inset-8 opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 -z-10 ${cat.color.split(' ')[0]}`}></div>
                
                <div className="relative z-10 flex-grow flex flex-col">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 shadow-sm ${cat.color}`}>
                    {cat.icon}
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-800 mb-3 tracking-tight">{cat.name}</h3>
                  <p className="text-slate-500 mb-8 leading-relaxed flex-grow">{cat.desc}</p>
                  
                  <div className="mt-auto inline-flex items-center text-sm font-bold text-slate-400 group-hover:text-teal-600 transition-colors">
                    Donate {cat.name} 
                    <ArrowRight size={18} className="ml-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section / Call to Action */}
      <section id="impact" className="py-24 lg:py-32 relative overflow-hidden bg-slate-900 text-white rounded-t-[3rem] lg:rounded-t-[4rem] shadow-2xl">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-teal-400 via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <Heart className="w-20 h-20 mx-auto text-teal-400 mb-10 animate-pulse fill-teal-400/20" />
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight tracking-tight">Your unused items are someone else's treasure.</h2>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto font-medium">Join our community of donors and help us bring smiles to thousands of faces.</p>
          <button 
            onClick={() => handleDonateClick()}
            className="bg-gradient-to-r from-teal-500 to-emerald-400 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl shadow-teal-900/50 hover:shadow-teal-500/30 hover:scale-105 transition-all duration-300"
          >
            Make a Donation Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-teal-500 p-2 rounded-xl">
                <Heart className="h-5 w-5 text-white fill-white/20" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">KindShare</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">Bridging the gap between excess and necessity. A platform to easily donate and share love securely.</p>
            <div className="text-sm font-medium">© {new Date().getFullYear()} KindShare Foundation.</div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#how-it-works" className="hover:text-teal-400 transition-colors">How it works</a></li>
              <li><a href="#categories" className="hover:text-teal-400 transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 font-medium">
              <li className="flex items-center gap-3"><Phone size={20} className="text-teal-500" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-3"><MapPin size={20} className="text-teal-500" /> 123 Kindness St, Hope City</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Donation Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Glass Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md animate-fade-in-up" style={{ animationDuration: '0.3s' }}
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-[0_20px_60px_rgb(0,0,0,0.15)] overflow-hidden flex flex-col max-h-[90vh] animate-fade-in-up" style={{ animationDuration: '0.4s' }}>
            
            {/* Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <h3 className="text-2xl font-extrabold text-slate-800 flex items-center gap-3 tracking-tight">
                <div className="bg-teal-50 p-2 rounded-xl text-teal-600">
                  <Heart size={24} className="fill-teal-100" />
                </div>
                Donate {selectedCategory}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form Area */}
            <div className="p-8 overflow-y-auto custom-scrollbar bg-slate-50/50">
              {formStatus === 'success' ? (
                // Success State
                <div className="py-16 flex flex-col items-center text-center animate-fade-in-up">
                  <div className="w-28 h-28 bg-emerald-100 rounded-[2rem] flex items-center justify-center mb-8 shadow-sm">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600" />
                  </div>
                  <h4 className="text-4xl font-extrabold text-slate-800 mb-4 tracking-tight">Thank You!</h4>
                  <p className="text-slate-600 mb-10 max-w-md text-lg">Your donation request has been received. Our team will contact you shortly to arrange the pickup.</p>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-2xl font-bold shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    Return to Home
                  </button>
                </div>
              ) : (
                // Input Form
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {/* Category Selection (Disabled context) */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Selected Category</label>
                    <div className="w-full bg-slate-100/80 border border-slate-200 text-slate-600 rounded-2xl px-5 py-4 font-semibold flex items-center gap-3 cursor-not-allowed">
                       <Package size={20} className="text-slate-400" /> {selectedCategory}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Pickup Address</label>
                    <textarea 
                      required
                      rows="3"
                      className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 resize-none font-medium shadow-sm"
                      placeholder="Enter complete address with landmark..."
                    ></textarea>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Item Description (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all placeholder:text-slate-400 font-medium shadow-sm"
                      placeholder="E.g., 5 pairs of winter clothes in good condition"
                    />
                  </div>

                  {/* Photo upload mock */}
                  <div className="border-2 border-dashed border-slate-300 rounded-[2rem] p-8 flex flex-col items-center justify-center text-slate-500 bg-slate-50/50 hover:bg-teal-50/50 hover:border-teal-400 hover:text-teal-700 transition-colors cursor-pointer group mt-2">
                    <div className="bg-white shadow-sm group-hover:bg-teal-100 p-4 rounded-2xl mb-4 transition-colors">
                      <Camera size={28} className="text-slate-400 group-hover:text-teal-600" />
                    </div>
                    <span className="font-bold">Click to upload photos of items</span>
                    <span className="text-sm mt-1 text-slate-400 font-medium">Max size: 5MB (Optional)</span>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-3 sticky bottom-0 bg-slate-50/95 backdrop-blur-sm z-10 pb-2">
                    <button 
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-8 py-4 rounded-2xl font-bold text-slate-600 hover:bg-slate-200 transition-colors w-full sm:w-auto"
                      disabled={formStatus === 'submitting'}
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="bg-teal-600 hover:bg-teal-700 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-teal-600/20 hover:shadow-teal-700/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center min-w-[200px] w-full sm:w-auto hover:-translate-y-0.5 active:scale-95"
                    >
                      {formStatus === 'submitting' ? (
                         <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        "Confirm Pickup"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}