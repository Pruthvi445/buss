"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

// Check your file paths carefully!
import { setSelectedBus } from "../../redux/features/DataSlice";
import { Pattern } from "../../components/Pattern";
import JourneyInfo from "../../components/JourneyInfo";
import TripSummary from "../../components/TripSummary";
import { Bus, ChevronLeft } from 'lucide-react';
import Link from "next/link";

const Booking = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [activeDeck, setActiveDeck] = useState("lower");

  // Safety: Adding fallback empty array to prevent .find() error
  const allBuses = useSelector((state) => state.data?.allBuses || []);
  const selectedBus = useSelector((state) => state.data?.selectedBus);

  useEffect(() => {
    if (allBuses.length > 0) {
      const bus = allBuses.find((b) => b.journeyId === id);
      if (bus) {
        dispatch(setSelectedBus(bus));
      }
    }
  }, [id, allBuses, dispatch]);

  // Loading State with a premium feel
  if (!selectedBus) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-amber-500 mb-4"></div>
        <p className="text-xs font-black uppercase tracking-widest text-zinc-400">Initializing Journey...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* Premium Sticky Header */}
      <header className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 py-4 px-6 md:px-12 border-b border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link href="/alltrips" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft size={20} className="text-zinc-600" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-zinc-900 p-2.5 rounded-xl shadow-lg shadow-zinc-200">
              <Bus size={18} className="text-amber-500" />
            </div>
            <div>
              <h1 className="text-zinc-900 text-lg font-black uppercase tracking-tighter leading-none">
                {selectedBus.busName.split(' ')[0]} <span className="text-amber-500">{selectedBus.busName.split(' ')[1]}</span>
              </h1>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{selectedBus.serviceType}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Pass ID to JourneyInfo for details */}
        <JourneyInfo id={id} />

        <div className="flex flex-col xl:flex-row gap-10 items-start mt-10">
          {/* Main Seat Selection Card */}
          <div className="flex-1 bg-white rounded-[3.5rem] shadow-sm border border-gray-100 p-8 md:p-14">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
              <div>
                <h2 className="font-black text-4xl text-zinc-900 tracking-tighter">SELECT <span className="text-amber-500">BERTH</span></h2>
                <p className="text-xs font-bold text-gray-400 uppercase mt-1 tracking-widest">Click on a seat to reserve</p>
              </div>

              {/* Deck Switcher Button */}
              <div className="flex bg-zinc-100 p-1.5 rounded-2xl w-full md:w-auto">
                <button 
                  onClick={() => setActiveDeck("lower")} 
                  className={`flex-1 md:flex-none px-10 py-3.5 rounded-xl text-[10px] font-black tracking-widest transition-all duration-300 ${activeDeck === "lower" ? "bg-white text-zinc-900 shadow-xl" : "text-gray-400 hover:text-zinc-600"}`}
                >
                  LOWER
                </button>
                <button 
                  onClick={() => setActiveDeck("upper")} 
                  className={`flex-1 md:flex-none px-10 py-3.5 rounded-xl text-[10px] font-black tracking-widest transition-all duration-300 ${activeDeck === "upper" ? "bg-white text-zinc-900 shadow-xl" : "text-gray-400 hover:text-zinc-600"}`}
                >
                  UPPER
                </button>
              </div>
            </div>

            {/* Pattern/Bus Layout Area */}
            <div className="relative border-[12px] border-zinc-50 rounded-[4rem] p-8 md:p-16 flex justify-center bg-gray-50/50 overflow-hidden">
               {/* Decorative subtle gradient for the bus floor */}
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-100/20 to-transparent"></div>
               <div className="relative z-10 w-full flex justify-center">
                  <Pattern sit={activeDeck} id={id} />
               </div>
            </div>
          </div>

          {/* Sidebar Summary */}
          <TripSummary id={id} />
        </div>
      </div>
    </div>
  );
};

export default Booking;