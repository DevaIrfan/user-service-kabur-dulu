import axios from "axios";

const TICKET_SERVICE_URL = process.env.TICKET_SERVICE_URL;

export const getRoutes = async () =>
  axios.get(`${TICKET_SERVICE_URL}/routes`);

export const getSchedules = async (routeId) =>
  axios.get(`${TICKET_SERVICE_URL}/schedules?route_id=${routeId}`);

export const createReservation = async ({ schedule_id, passenger_name, seat_number, user_id, token }) => {
  try {
    const response = await axios.post(
      `${TICKET_SERVICE_URL}/reservations`,
      {
        schedule_id,
        passenger_name,
        seat_number,
        user_id
      },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      }
    );

    return { success: true, data: response.data };

  } catch (err) {
    console.error("ERROR FROM TICKET-SERVICE:", err.response?.data || err.message);
    return { success: false, error: err.response?.data || err.message };
  }
};
