"use client";
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Ticket, Armchair, CreditCard, CheckCircle2 } from 'lucide-react';
import { bookSeats } from "@/app/redux/features/busBookSlice";

const TripSummary = ({id}) => {
  const dispatch = useDispatch();
  const selectedSeat = useSelector((state) => state.data.selectedSeat);
  const { loading } = useSelector((state) => state.busBook);

  const selectedSeatsArray = selectedSeat?.seatids || [];
  const totalPrice = selectedSeat?.price || 0;

  console.log(selectedSeat);
  
  const handleProceedToPay = async () => {
    if (selectedSeatsArray.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    try {
      // Sending all seat IDs at once to the new function
      await dispatch(bookSeats({ 
        busId: selectedSeat.id || selectedSeat.busID, 
        seatIds: selectedSeatsArray 
      })).unwrap();

      alert("Booking Successful! 🎉");
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Booking Failed: " + error);
    }
  };

  return (
    <aside className="w-full xl:w-[400px] sticky top-24">
      <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
        <div className="bg-zinc-900 p-8 text-white relative">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-widest">Your Trip</h3>
              <p className="text-zinc-500 text-[10px] font-bold uppercase mt-1">Ticket ID: #RL-8829</p>
            </div>
            <div className="bg-amber-500 p-3 rounded-2xl">
              <Ticket className="text-zinc-900" size={24} />
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4">Selected Berths</p>
            <div className="flex flex-wrap gap-3">
              {selectedSeatsArray.length > 0 ? selectedSeatsArray.map((s) => (
                <div key={s} className="bg-white border-2 border-amber-100 px-4 py-2 rounded-2xl flex items-center gap-3 shadow-sm">
                  <Armchair size={16} className="text-amber-500" />
                  <span className="text-sm font-black text-zinc-800">{s}</span>
                </div>
              )) : (
                <div className="w-full py-8 border-2 border-dashed border-gray-100 rounded-[2rem] flex flex-col items-center justify-center bg-gray-50/50">
                  <p className="text-gray-400 font-bold text-[10px] uppercase">No Seat Selected</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100">
            <div className="flex justify-between text-sm font-bold text-gray-500 mb-3">
              <span>Seat(s) Count</span>
              <span>{selectedSeatsArray.length}</span>
            </div>
            <div className="pt-6 border-t border-dashed border-gray-200">
              <p className="text-[10px] font-black text-gray-400 uppercase">Total Amount</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-4xl font-black text-zinc-900 tracking-tighter">₹{totalPrice}</span>
                <CreditCard size={20} className="text-zinc-400" />
              </div>
            </div>
          </div>

          <button 
            onClick={handleProceedToPay} 
            disabled={selectedSeatsArray.length === 0 || loading} 
            className={`w-full group relative font-black py-5 rounded-[2rem] shadow-xl transition-all active:scale-[0.97] flex items-center justify-center gap-3 text-lg ${
              selectedSeatsArray.length > 0 && !loading ? 'bg-amber-500 text-zinc-950' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 size={24} />
            {loading ? "BOOKING..." : "PROCEED TO PAY"}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default TripSummary;