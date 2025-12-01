import supabase from "../config/supabaseClient.js";

// ===== GET PROFILE =====
export const getProfile = async (req, res) => {
  const userId = req.user.id;

  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, created_at")
    .eq("id", userId)
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.json({ user: data });
};

// ===== UPDATE PROFILE =====
export const updateProfile = async (req, res) => {
  const userId = req.user.id;
  const { name, email } = req.body;

  const { data, error } = await supabase
    .from("users")
    .update({ name, email })
    .eq("id", userId)
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Profile updated", user: data });
};

// ===== DELETE USER (opsional) =====
export const deleteUser = async (req, res) => {
  const userId = req.user.id;

  const { error } = await supabase
    .from("users")
    .delete()
    .eq("id", userId);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "User deleted successfully" });
};

// ===== GET USER RESERVATIONS (HISTORY) =====
export const getUserReservations = async (req, res) => {
  const userId = req.user.id;

  const { data, error } = await supabase
    .from("reservations")
    .select("id, schedule_id, passenger_name, seat_number, status, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json({ error: error.message });

  res.json({ reservations: data });
};
