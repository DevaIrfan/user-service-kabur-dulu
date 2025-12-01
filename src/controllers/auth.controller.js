import supabase from "../config/supabaseClient.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await hashPassword(password);

  // INSERT harus pakai password_hash !
  const { data, error } = await supabase
    .from("users")
    .insert([{ name, email, password_hash: hashed }]) 
    .select()
    .single();

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "User registered", user: data });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  // SELECT password_hash!
  const { data: user, error } = await supabase
    .from("users")
    .select("id, name, email, password_hash")
    .eq("email", email)
    .single();

  if (!user) return res.status(400).json({ error: "Email not found" });

  const isValid = await comparePassword(password, user.password_hash);

  if (!isValid) return res.status(400).json({ error: "Wrong password" });

  const token = signToken({ id: user.id, email: user.email });

  res.json({ message: "Login success", token, user });
};
