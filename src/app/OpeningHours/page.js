"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Scissors, Star, MapPin, Phone, Instagram, 
  Facebook, ChevronRight, Menu, X, CheckCircle2, 
  Award, Users, Zap, ShieldCheck, Twitter, Youtube, MessageCircle,
  Gem, Sparkles, Map
} from 'lucide-react';

const LandingPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar color change on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contactAction = () => {
    window.open("https://wa.me/923214567890", "_blank"); 
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const services = [
    { title: "The Royal Fade", price: "$45", time: "45 min", img: "https://images.unsplash.com/photo-1599351473219-283b54817c74?q=80&w=600" },
    { title: "Beard Sculpting", price: "$30", time: "30 min", img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600" },
    { title: "Straight Razor Shave", price: "$35", time: "40 min", img: "https://images.unsplash.com/photo-1621605815841-aa897bd07b3d?q=80&w=600" },
    { title: "Executive Treatment", price: "$90", time: "90 min", img: "https://images.unsplash.com/photo-1512690196236-027582b1373a?q=80&w=600" },
    { title: "Buzz Cut & Shape", price: "$25", time: "20 min", img: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=600" },
    { title: "Long Hair Styling", price: "$55", time: "60 min", img: "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?q=80&w=600" },
    { title: "Kid's Gentleman Cut", price: "$20", time: "30 min", img: "https://images.unsplash.com/photo-1505033575518-a36ea2ef75ae?q=80&w=600" },
    { title: "Color & Highlights", price: "$75", time: "120 min", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600" },
  ];

  return (
    <div className="bg-[#020202] text-white min-h-screen font-sans selection:bg-amber-500 selection:text-black">
      
      {/* --- NAVIGATION (Mobile Fix) --- */}
      <nav className={`fixed w-full z-[200] transition-all duration-500 px-6 py-5 flex justify-between items-center ${scrolled ? 'bg-black/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-2 rounded-lg rotate-12">
            <Scissors className="text-black w-6 h-6" />
          </div>
          <h2 className="text-3xl font-black tracking-tighter italic">ROYAL<span className="text-amber-500">CUTS</span></h2>
        </div>

        <div className="hidden lg:flex gap-12 font-bold text-[11px] uppercase tracking-[0.4em]">
          {["Home", "Services", "Experience", "Team", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-amber-500 transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-amber-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={contactAction} className="hidden md:block bg-amber-500 text-black px-8 py-3 font-black text-xs uppercase tracking-tighter hover:bg-white transition-all">
            Contact Now
          </button>
          {/* 3 Dots / Menu Button */}
          <button className="lg:hidden z-[210] p-2 bg-white/5 rounded-full" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={30} className="text-amber-500" /> : <Menu size={30} />}
          </button>
        </div>
      </nav>

      {/* --- FULL SCREEN MOBILE MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed inset-0 bg-black z-[190] flex flex-col justify-center items-center gap-8 lg:hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>
            {["Home", "Services", "Experience", "Team", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-5xl font-black uppercase tracking-tighter hover:text-amber-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <button onClick={contactAction} className="mt-10 bg-amber-500 text-black px-12 py-5 font-black text-xl uppercase flex items-center gap-4">
              <MessageCircle /> WhatsApp
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION (Ultra Big) --- */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2000" className="w-full h-full object-cover opacity-50 scale-105" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <span className="flex items-center gap-2 text-amber-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-6">
              <Gem size={14} /> The Gold Standard of Grooming
            </span>
            <h1 className="text-[12vw] lg:text-[180px] font-black uppercase leading-[0.8] tracking-tighter mb-8">
              MASTER <br /> <span className="text-amber-500 italic">PIECE.</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-10 items-start">
                <p className="text-zinc-400 max-w-md text-xl font-light leading-relaxed">
                  Experience a blend of traditional craftsmanship and modern edge. Every cut is a signature.
                </p>
                <button onClick={contactAction} className="bg-white text-black px-12 py-6 font-black uppercase text-sm hover:bg-amber-500 transition-all flex items-center gap-4 group">
                  Connect With Us <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="bg-amber-500 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { l: "Expert Barbers", v: "15+" }, { l: "Client Base", v: "10k+" },
            { l: "Styles Created", v: "25k" }, { l: "Ratings", v: "5.0" }
          ].map((s, i) => (
            <div key={i} className="text-black text-center border-r border-black/10 last:border-0">
              <p className="text-5xl md:text-7xl font-black tracking-tighter">{s.v}</p>
              <p className="font-bold uppercase text-[10px] tracking-widest">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SERVICES (Detailed & Long) --- */}
      <section id="services" className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-6">
            <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none">THE <br /> <span className="text-amber-500">MENU</span></h2>
            <p className="text-zinc-500 max-w-sm font-bold uppercase text-xs tracking-widest border-l border-white/20 pl-6 pb-2">
              Select from our range of premium grooming services tailored for the modern gentleman.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((s, idx) => (
              <motion.div 
                key={idx}
                initial="hidden" whileInView="visible" variants={fadeInUp}
                className="group relative bg-zinc-900/20 border border-white/5 overflow-hidden"
              >
                <div className="h-[500px] overflow-hidden">
                  <img src={s.img} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" alt={s.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                </div>
                <div className="absolute bottom-0 left-0 w-full p-8 transition-transform duration-500 group-hover:-translate-y-4">
                  <div className="flex justify-between items-end mb-4">
                    <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">{s.title}</h3>
                    <span className="text-amber-500 font-black text-2xl">{s.price}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-widest"><Clock size={14} /> {s.time}</span>
                    <button onClick={contactAction} className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black px-4 py-2 font-black text-[10px] uppercase">Contact</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- THE EXPERIENCE (Badi Content Section) --- */}
      <section id="experience" className="py-40 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 border-l-4 border-t-4 border-amber-500 opacity-20" />
                <img src="https://images.unsplash.com/photo-1512690196236-027582b1373a?q=80&w=800" className="rounded-none relative z-10 w-full grayscale" alt="Interior" />
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-500/10 blur-[100px]" />
            </div>
            <div>
                <h2 className="text-6xl font-black uppercase mb-12 tracking-tighter italic">Why we are <span className="text-amber-500">Different.</span></h2>
                <div className="space-y-12">
                    {[
                        { t: "Elite Craftsmanship", d: "Our barbers aren't just staff; they are artists with years of specialized training.", icon: <Award /> },
                        { t: "Premium Ambience", d: "Luxury seating, curated music, and a private club feel for total relaxation.", icon: <Sparkles /> },
                        { t: "Health & Safety", d: "Medical-grade sterilization for every tool, every single time.", icon: <ShieldCheck /> }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-8 group">
                            <div className="w-16 h-16 shrink-0 bg-white/5 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-all">
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold uppercase mb-2 tracking-tighter">{item.t}</h4>
                                <p className="text-zinc-500 leading-relaxed font-light">{item.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* --- BUSINESS HOURS (Clean & Large) --- */}
      <section id="opening" className="py-40 px-6 border-b border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-8xl font-black uppercase mb-20 tracking-tighter">Open <span className="text-amber-500 italic">Daily.</span></h2>
          <div className="grid md:grid-cols-3 gap-12">
             <div className="p-10 bg-zinc-900/40 border border-white/5">
                <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest mb-4">Weekdays</p>
                <p className="text-3xl font-black tracking-tighter">09:00 AM</p>
                <p className="text-3xl font-black tracking-tighter text-amber-500 underline underline-offset-8">10:00 PM</p>
             </div>
             <div className="p-10 bg-white text-black">
                <p className="text-zinc-600 font-bold uppercase text-[10px] tracking-widest mb-4">Saturdays</p>
                <p className="text-3xl font-black tracking-tighter">10:00 AM</p>
                <p className="text-3xl font-black tracking-tighter underline underline-offset-8 text-amber-600">08:00 PM</p>
             </div>
             <div className="p-10 bg-zinc-900/40 border border-white/5">
                <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest mb-4">Sundays</p>
                <p className="text-3xl font-black tracking-tighter">11:00 AM</p>
                <p className="text-3xl font-black tracking-tighter text-amber-500 underline underline-offset-8">06:00 PM</p>
             </div>
          </div>
          <button onClick={contactAction} className="mt-20 w-full max-w-md mx-auto bg-amber-500 text-black py-6 font-black uppercase text-sm tracking-widest hover:bg-white transition-all">
             Check Real-time Availability
          </button>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contact" className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 border-b border-white/10 pb-20">
            <div>
                <h2 className="text-5xl font-black italic mb-10">ROYAL<span className="text-amber-500">CUTS</span></h2>
                <div className="space-y-6">
                    <p className="flex items-center gap-4 text-xl font-bold uppercase"><MapPin className="text-amber-500" /> 789 Elite Avenue, Manhattan, NY</p>
                    <p className="flex items-center gap-4 text-xl font-bold uppercase"><Phone className="text-amber-500" /> +1 (555) 900-1234</p>
                </div>
            </div>
            <div className="flex flex-col items-end justify-center">
                <p className="text-zinc-500 uppercase tracking-widest text-xs mb-6">Follow the movement</p>
                <div className="flex gap-6">
                    {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                        <div key={i} className="w-16 h-16 bg-zinc-900 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all cursor-pointer">
                            <Icon size={24} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className="pt-10 text-center">
             <p className="text-[10px] text-zinc-700 font-black uppercase tracking-[1em]">
                © 2026 ROYAL CUTS WORLDWIDE. NO BACKEND NEEDED. DIRECT CONNECT.
             </p>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;