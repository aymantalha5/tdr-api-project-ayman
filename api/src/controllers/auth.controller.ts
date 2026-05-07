import { Context } from "hono";
import { register, login } from "../services/auth.service";

// ======================
// REGISTER
// ======================
export const registerController = async (c: Context) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    // 🔒 Validation
    if (!email || !password) {
      return c.json(
        { error: "Email and password are required" },
        400
      );
    }

    const user = await register(email, password);

    // 🔒 Ne jamais renvoyer le password
    const { password: _, ...safeUser } = user;

    return c.json(
      {
        message: "User created successfully",
        user: safeUser,
      },
      201
    );
  } catch (error: any) {
    return c.json(
      {
        error: error.message || "Registration failed",
      },
      400
    );
  }
};

// ======================
// LOGIN
// ======================
export const loginController = async (c: Context) => {
  try {
    const body = await c.req.json();
    const { email, password } = body;

    // 🔒 Validation
    if (!email || !password) {
      return c.json(
        { error: "Email and password are required" },
        400
      );
    }

    const token = await login(email, password);

    return c.json({
      message: "Login successful",
      token,
    });
  } catch (error: any) {
    return c.json(
      {
        error: error.message || "Invalid credentials",
      },
      401
    );
  }
};