"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { MoveRight, MapPin, Globe, Compass } from "lucide-react";

const HeroGateway = () => {
  const router = useRouter();

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-white overflow-hidden p-6">
      {/* Abstract Background Shapes (Behance Style) */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-50 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-zinc-100 rounded-full blur-3xl opacity-60" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left: Bold Typography */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="flex items-center gap-2 text-amber-600 font-black text-xs uppercase tracking-[0.4em]">
              <Compass size={16} /> Explore the road
            </span>
            <h1 className="text-7xl md:text-8xl font-black text-zinc-900 tracking-tighter leading-[0.9]">
              YOU'RE <br /> 
              GOING ON <br /> 
              <span className="text-amber-500">A TRIP.</span>
            </h1>
          </div>
          
          <p className="text-zinc-500 text-lg font-medium max-w-md leading-relaxed">
            Experience premium intercity travel with verified buses, 
            instant refunds, and world-class comfort.
          </p>

          <button 
            onClick={() => router.push('/alltrips')}
            className="group flex items-center gap-4 bg-zinc-900 text-white px-8 py-5 rounded-[2rem] hover:bg-amber-500 hover:text-zinc-900 transition-all duration-500 shadow-2xl shadow-zinc-200"
          >
            <span className="font-black uppercase tracking-widest text-sm">Find Your Journey</span>
            <div className="bg-white/10 group-hover:bg-zinc-900/10 p-2 rounded-full transition-colors">
              <MoveRight className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        {/* Right: Decorative Visual Card */}
        <div className="relative">
          {/* Main Decorative Image/Card */}
          <div className="relative z-10 bg-zinc-900 rounded-[3rem] p-2 overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <div className="bg-zinc-800 rounded-[2.5rem] p-10 border border-white/5">
                <div className="flex justify-between items-start mb-20">
                    <Globe className="text-amber-500" size={40} />
                    <div className="text-right">
                        <p className="text-zinc-500 text-[10px] font-black uppercase">Service</p>
                        <p className="text-white font-bold">24/7 Premium</p>
                    </div>
                </div>
                
                <div className="space-y-2">
                    <h2 className="text-4xl font-black text-white">RESERVE <br/> YOUR SEAT</h2>
                    <div className="h-1 w-20 bg-amber-500 rounded-full"></div>
                </div>
            </div>
          </div>

          {/* Floating Accessory Badge */}
          <div className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-[2rem] shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce">
            <div className="bg-green-100 p-3 rounded-2xl text-green-600">
                <MapPin size={24} />
            </div>
            <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Routes</p>
                <p className="text-zinc-900 font-black text-xl leading-none">500+ Cities</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroGateway;