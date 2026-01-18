"use client";
import React from "react";
import { Armchair } from "lucide-react";

const Seat = ({ seat, selected, onClick }) => {
  const isBooked = seat.status === "booked";

  return (
    <div
      onClick={onClick}
      className={`
        relative h-20 w-14 flex flex-col items-center justify-between py-3 rounded-2xl border-2 transition-all duration-500 group
        ${
          isBooked
            ? "bg-zinc-100 border-zinc-200 text-zinc-300 cursor-not-allowed grayscale"
            : selected
            ? "bg-amber-500 border-amber-600 text-amber-950 -translate-y-2 shadow-[0_15px_30px_-10px_rgba(245,158,11,0.5)] z-20"
            : "bg-white border-zinc-100 text-zinc-500 cursor-pointer hover:border-amber-400 hover:shadow-xl hover:-translate-y-1"
        }
      `}
    >
      {/* Berth Headrest (Physical Detail) */}
      <div 
        className={`absolute top-2 w-10 h-1.5 rounded-full transition-colors 
        ${selected ? 'bg-amber-700/40' : 'bg-zinc-200'}`} 
      />

      {/* Seat Icon or ID */}
      <div className="flex flex-col items-center mt-2">
        <Armchair size={16} className={selected ? "text-amber-900" : "text-zinc-300"} />
        <span className="text-[12px] font-black tracking-tighter mt-1 uppercase">
          {seat.id}
        </span>
      </div>

      {/* Price / Status Label */}
      <div className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest
        ${selected ? 'bg-amber-600/20 text-amber-900' : 'bg-zinc-100 text-zinc-400'}
      `}>
        {isBooked ? "SOLD" : `₹${seat.price}`}
      </div>

      {/* Selected Indicator Glow */}
      {selected && (
        <div className="absolute -bottom-1 w-6 h-1 bg-amber-600 blur-sm rounded-full" />
      )}
    </div>
  );
};

export default Seat;