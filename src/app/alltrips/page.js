"use client";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"; 
import { fetchBuses } from "@/app/redux/features/DataSlice"
import { useRouter } from "next/navigation";
import { Bus, Clock, ArrowRight, Zap, ShieldCheck } from "lucide-react";

const AllTrips = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const { allBuses: buses, loading, error } = useSelector((state) => state.data);
  
  useEffect(() => {
    dispatch(fetchBuses());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="p-20 flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="font-black text-zinc-400 uppercase tracking-widest text-[10px]">Loading Trips...</p>
      </div>
    );
  }

  if (error) return <div className="p-20 text-center text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <span className="text-amber-600 font-black text-xs uppercase tracking-[0.4em]">Premium Travel</span>
          <h1 className="text-6xl font-black text-zinc-900 tracking-tighter mt-2">
            AVAILABLE <span className="text-amber-500">TRIPS</span>
          </h1>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {buses.map((trip) => (
            <div 
              key={trip.journeyId}
              onClick={() => router.push(`/booking/${trip.journeyId}`)}
              className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-amber-200/40 transition-all duration-500 cursor-pointer flex flex-col md:flex-row"
            >
              <div className="flex-1 p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-zinc-900 p-3 rounded-2xl text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-all duration-500">
                    <Bus size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-2xl text-zinc-900 uppercase tracking-tighter leading-none">{trip.busName}</h3>
                    <p className="text-[10px] text-amber-600 font-black tracking-[0.2em] uppercase mt-1">{trip.serviceType}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 mb-8">
                  <div>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">From</p>
                    <p className="text-2xl font-black text-zinc-900 tracking-tighter">{trip.route.from}</p>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4">
                    <div className="w-full h-[1px] border-t-2 border-dashed border-gray-100 relative">
                       <ArrowRight size={18} className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-amber-400 bg-white" />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">To</p>
                    <p className="text-2xl font-black text-zinc-900 tracking-tighter">{trip.route.to}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-2"><Clock size={14} className="text-amber-500" /><span className="text-xs font-black text-zinc-600 uppercase">{trip.route.departure.time}</span></div>
                  <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-green-500" /><span className="text-xs font-black text-zinc-600 uppercase">Verified</span></div>
                </div>
              </div>

              <div className="bg-zinc-900 md:w-44 flex flex-col items-center justify-center p-8 text-white relative group-hover:bg-zinc-800 transition-colors">
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-1">Ticket Price</p>
                <div className="flex flex-col items-center mb-8 relative z-10">
                  <span className="text-4xl font-black text-amber-500 tracking-tighter">₹{trip.bus?.seats?.[0]?.price || 0}</span>
                </div>
                <button className="w-full py-4 bg-amber-500 rounded-2xl text-zinc-900 text-[10px] font-black uppercase tracking-[0.2em] group-hover:bg-white transition-all">
                  Select Seats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllTrips;