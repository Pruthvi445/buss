import React from 'react';
import { Bus, MapPin, Clock, Navigation, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useSelector } from 'react-redux';

const JourneyInfo = ({id}) => {
   const businfo = useSelector((state)=> state.data.allBuses.find((bus) => bus.journeyId === id));
   
   if (!businfo) return <div className="p-10 text-center font-black uppercase tracking-widest text-zinc-400">Loading journey details...</div>;

  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-900 overflow-hidden mb-10 transition-all hover:shadow-xl hover:shadow-gray-200/50">
      <div className="grid grid-cols-1 lg:grid-cols-4">
        
        {/* Left: Journey Details */}
        <div className="lg:col-span-3 p-8 sm:p-12">
          
          {/* --- NEW: BUS NAME HEADER --- */}
          <div className="mb-10 flex items-center gap-4">
            <div className="h-12 w-1.5 bg-amber-500 rounded-full"></div>
            <div>
              <h1 className="text-3xl font-black text-zinc-900 tracking-tighter uppercase leading-none">
                {businfo.busName}
              </h1>
              <p className="text-[10px] text-amber-600 font-black tracking-[0.3em] uppercase mt-1">
                {businfo.serviceType} • {businfo.journeyId}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start gap-8">
            <div className="space-y-1">
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Departure</span>
              <h2 className="text-5xl font-black text-zinc-900 tracking-tighter">{businfo.route.departure.city}</h2>
              <p className="text-gray-400 font-bold flex items-center gap-1 uppercase text-xs">
                <MapPin size={14} className="text-amber-500" /> {businfo.route.departure.point}
              </p>
              <p className="text-3xl font-black text-zinc-900 mt-4">
                {businfo.route.departure.time.split(' ')[0]} <span className="text-lg text-gray-400">{businfo.route.departure.time.split(' ')[1]}</span>
              </p>
            </div>

            <div className="flex-1 px-4 lg:px-12 pt-14 hidden md:block">
              <div className="relative flex items-center justify-center">
                <div className="w-full h-[2px] bg-dashed bg-gray-200 absolute border-t-2 border-dashed border-gray-200"></div>
                <div className="bg-white px-6 z-10">
                  <div className="bg-amber-50 p-3 rounded-full animate-bounce">
                    <Bus size={28} className="text-amber-500" />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-col items-center gap-1">
                <div className="flex items-center gap-2 bg-zinc-900 px-4 py-1.5 rounded-full shadow-lg">
                  <Clock size={14} className="text-amber-500" />
                  <span className="text-[10px] font-black text-white tracking-widest uppercase">{businfo.route.duration} journey</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 sm:text-right">
              <span className="bg-zinc-100 text-zinc-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Arrival</span>
              <h2 className="text-5xl font-black text-zinc-900 tracking-tighter">{businfo.route.arrival.city}</h2>
              <p className="text-gray-400 font-bold flex items-center gap-1 sm:justify-end uppercase text-xs">
                {businfo.route.arrival.point} <MapPin size={14} className="text-red-500" />
              </p>
              <p className="text-3xl font-black text-zinc-900 mt-4">
                {businfo.route.arrival.time.split(' ')[0]} <span className="text-lg text-gray-400">{businfo.route.arrival.time.split(' ')[1]}</span>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-gray-50 pt-8">
            {businfo.route.stops.map((stop) => (
              <div key={stop} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full border-2 border-amber-500 bg-white shadow-[0_0_10px_rgba(245,158,11,0.4)]"></div>
                <span className="text-xs font-black text-gray-500 uppercase tracking-tighter">{stop}</span>
              </div>
            ))}
            <div className="ml-auto flex items-center gap-2 text-amber-600 font-black text-xs bg-amber-50 px-4 py-2 rounded-xl">
              <Navigation size={14} /> {businfo.route.distance}
            </div>
          </div>
        </div>

        {/* Right: Premium Pricing Card */}
        <div className="bg-zinc-900 p-10 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap size={100} fill="white" />
          </div>
          <p className="text-zinc-500 text-[11px] font-black tracking-[0.2em] uppercase mb-2">Service Type</p>
          <h3 className="text-3xl font-black mb-8 tracking-tighter text-amber-500 leading-tight">
            {businfo.serviceType.split(' ')[0]} <br/>
            <span className="text-white text-xl font-bold uppercase tracking-widest">{businfo.serviceType.split(' ').slice(1).join(' ')}</span>
          </h3>
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3 text-zinc-300 text-xs font-bold bg-white/5 p-3 rounded-2xl border border-white/10">
              <ShieldCheck size={16} className="text-green-400" /> Instant Refund
            </div>
            <div className="flex items-center gap-3 text-zinc-300 text-xs font-bold bg-white/5 p-3 rounded-2xl border border-white/10">
              <CheckCircle2 size={16} className="text-amber-400" /> {businfo.bus.totalSeats} Seats Available
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JourneyInfo;