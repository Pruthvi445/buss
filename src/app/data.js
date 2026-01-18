// export function data() {
//   return {
//     bus: {
//       totalSeats: 40,
//       seats: [
//         // ===== UPPER LEVEL (20 Seats: 6 Left, 14 Right) =====
//         ...generateSeats("upper", 6, "UL", 600, "left"),
//         ...generateSeats("upper", 14, "UR", 600, "right"),

//         // ===== LOWER LEVEL (20 Seats: 6 Left, 14 Right) =====
//         ...generateSeats("lower", 6, "LL", 500, "left"),
//         ...generateSeats("lower", 14, "LR", 500, "right")
//       ]
//     }
//   };
// }

// // Helper function to keep the data clean and consistent
// function generateSeats(level, count, prefix, price, side) {
//   const seats = [];
//   for (let i = 1; i <= count; i++) {
//     // Calculate row assuming 2 seats per row for a standard bus aisle layout
//     const row = Math.ceil(i / 2); 
//     seats.push({
//       id: `${prefix}${i}`,
//       row: row,
//       side: side,
//       level: level,
//       status: (i % 7 === 0) ? "booked" : "available", // Randomizing some booked seats
//       price: price
//     });
//   }
//   return seats;
// }