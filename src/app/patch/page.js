"use client";
import { useState } from "react";

export default function SeatBookingManager() {
  const [journeyId, setJourneyId] = useState(""); 
  const [seatId, setSeatId] = useState("");       
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleBooking = async () => {
    if (!journeyId || !seatId) {
      setMessage("❌ Journey ID aur Seat ID bhariye.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // 1. Bus ka pura data fetch karo journeyId se
      const response = await fetch(`http://localhost:3001/buses?journeyId=${journeyId.trim().toUpperCase()}`);
      const buses = await response.json();

      if (!buses || buses.length === 0) {
        throw new Error("Bus nahi mili. Please check Journey ID.");
      }

      const targetBus = buses[0]; 
      const busDbId = targetBus.id; // Yeh 1, 2, 3... hoga

      // 2. Seats array ko update karo
      const updatedSeatsList = targetBus.bus.seats.map((seat) => {
        if (seat.id.toUpperCase() === seatId.trim().toUpperCase()) {
          return { ...seat, status: "booked" }; 
        }
        return seat;
      });

      // 3. Pura updated object taiyar karo (PUT ke liye pura body chahiye hota hai)
      const fullUpdatedData = {
        ...targetBus,
        bus: {
          ...targetBus.bus,
          seats: updatedSeatsList
        }
      };

      // 4. PUT Request (Yeh pura record update kar dega bina error ke)
      const putRes = await fetch(`http://localhost:3001/buses/${busDbId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullUpdatedData),
      });

      if (!putRes.ok) {
        const errorData = await putRes.text();
        console.error("Server Response:", errorData);
        throw new Error("Server update fail ho gaya.");
      }

      setMessage(`✅ Success! Seat ${seatId} ab booked hai.`);
      setSeatId(""); 
      
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
      console.error("Full Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto mt-10 bg-white rounded-3xl shadow-2xl border">
      <h2 className="text-xl font-bold mb-6">Bus Booking (Stable Update)</h2>
      <div className="space-y-4">
        <input
          placeholder="Journey ID (e.g. BUS001)"
          className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          value={journeyId}
          onChange={(e) => setJourneyId(e.target.value)}
        />
        <input
          placeholder="Seat ID (e.g. UL1)"
          className="w-full p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          value={seatId}
          onChange={(e) => setSeatId(e.target.value)}
        />
        <button
          onClick={handleBooking}
          disabled={loading}
          className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Processing..." : "Confirm Booking"}
        </button>
        {message && <div className="text-center font-bold mt-2">{message}</div>}
      </div>
    </div>
  );
}