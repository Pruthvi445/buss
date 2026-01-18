"use client";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedSeat } from "../redux/features/DataSlice";
import Seat from "./Seat"; 
import { CircleDot } from "lucide-react";

export const Pattern = ({ sit, id }) => {
  const dispatch = useDispatch();
  const selectedSeat = useSelector((state) => state.data.selectedSeat);
  const allBuses = useSelector((state) => state.data.allBuses);

  const busData = allBuses.find((bus) => bus.journeyId.toString() === id.toString());

  if (!busData || !busData.bus || !Array.isArray(busData.bus.seats)) {
    return (
      <div className="p-20 flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <p className="font-black text-zinc-400 uppercase tracking-widest text-[10px]">Syncing Layout...</p>
      </div>
    );
  }

  const seatsArray = busData.bus.seats;
  // Side matching based on standard 2+1 sleeper layouts
  const leftSeats = seatsArray.filter(
    (s) => s.side.toLowerCase() === "left" && s.level.toLowerCase() === sit.toLowerCase()
  );
  const rightSeats = seatsArray.filter(
    (s) => s.side.toLowerCase() === "right" && s.level.toLowerCase() === sit.toLowerCase()
  );

  const handleSeatClick = (seat) => {
    if (seat.status !== "available") return;
    
    const alreadySelected = selectedSeat.seatids.includes(seat.id);
    dispatch(
      setSelectedSeat({
        seatids: alreadySelected
          ? selectedSeat.seatids.filter(sid => sid !== seat.id)
          : [...selectedSeat.seatids, seat.id],
        price: alreadySelected
          ? selectedSeat.price - seat.price
          : selectedSeat.price + seat.price,
          setbusID: busData.id,
          
      })
    );
  };

  return (
    <div className="w-full max-w-sm mx-auto py-4">
      
      {/* --- FRONT SECTION (Driver on Right) --- */}
      <div className="flex justify-between items-end mb-10 px-4">
        {/* Entry / Door Side (Left) */}
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Entrance</span>
          <div className="w-12 h-1 bg-zinc-200 rounded-full"></div>
        </div>
        
        {/* Driver Cabin (Right) */}
        <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-zinc-100 shadow-sm">
          <div className="text-right">
            <span className="block text-[8px] font-black text-zinc-400 uppercase tracking-widest">RHD Unit</span>
            <span className="block text-[10px] font-black text-zinc-900 uppercase italic">Driver</span>
          </div>
          <div className="bg-zinc-900 p-2 rounded-xl text-amber-500">
            <CircleDot size={18} className="animate-pulse" />
          </div>
        </div>
      </div>

      {/* --- BUS INTERIOR LAYOUT --- */}
      <div className="relative flex justify-center gap-6 md:gap-10">
        
        {/* Left Column (Single Seats) */}
        <div className="flex flex-col gap-5">
          {leftSeats.map((seat) => (
            <Seat
              key={seat.id}
              seat={seat}
              selected={selectedSeat.seatids.includes(seat.id)}
              onClick={() => handleSeatClick(seat)}
            />
          ))}
        </div>

        {/* The Aisle (Walking space) */}
        <div className="flex flex-col justify-between py-4">
            <div className="w-px h-full border-l-2 border-dashed border-zinc-200 relative">
               <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 text-[9px] font-black text-zinc-300 uppercase tracking-[0.6em] whitespace-nowrap bg-gray-50 px-4">
                  Aisle Area
               </span>
            </div>
        </div>

        {/* Right Column (Double Seats) */}
        <div className="grid grid-cols-2 gap-5">
          {rightSeats.map((seat) => (
            <Seat
              key={seat.id}
              seat={seat}
              selected={selectedSeat.seatids.includes(seat.id)}
              onClick={() => handleSeatClick(seat)}
            />
          ))}
        </div>
      </div>

      {/* --- REAR SECTION --- */}
      <div className="mt-14 flex flex-col items-center">
        <div className="w-20 h-1.5 bg-zinc-100 rounded-full mb-2"></div>
        <p className="text-[9px] font-black text-zinc-300 uppercase tracking-[0.4em]">End of Coach</p>
      </div>
    </div>
  );
};