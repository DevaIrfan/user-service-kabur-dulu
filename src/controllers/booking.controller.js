import * as TicketService from "../services/ticketService.js";

export const createBooking = async (req, res) => {
  const { schedule_id, passenger_name, seat_number } = req.body;
  const user_id = req.user.id;

  // Grab token dari header
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Missing token" });
  }

  // Validasi minimal
  if (!schedule_id || !passenger_name || !seat_number) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    // Kirim ke Ticket-Service + token
    const response = await TicketService.createReservation({
      schedule_id,
      passenger_name,
      seat_number,
      user_id,
      token
    });

    // Jika TicketService mengembalikan error
    if (!response.success) {
      return res.status(400).json({ error: response.error });
    }

    return res.json({
      message: "Booking created",
      reservation: response.data || response.reservation
    });

  } catch (err) {
    console.error("Error in createBooking:", err);

    return res.status(500).json({
      error: "Ticket-Service unavailable",
      details: err.message
    });
  }
};
