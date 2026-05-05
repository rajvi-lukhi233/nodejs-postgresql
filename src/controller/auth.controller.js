import { createUser, findOneUser } from "../service/user.service.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { name, email, role, password } = req.body;
    const existUser = await findOneUser({ email }, ["id"]);
    if (existUser) {
      return res.fail(400, "This email is already registered");
    }
    const bcryptPass = await bcrypt.hash(password, 10);
    const user = await createUser({ name, email, role, password: bcryptPass });
    if (!user) {
      return res.fail(400, "user not registered");
    }
    let token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_KEY,
      {
        expiresIn: "24h",
      },
    );
    return res.success(201, "User registered successfully", { user, token });
  } catch (error) {
    console.log("RegisterUser API Error:", error);
    return res.fail(500, "Internal server error");
  }
};

export const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;
    let user = await findOneUser({ email });
    if (!user) {
      return res.fail(404, "User is not registered with this email.");
    }
    const comparePass = await bcrypt.compare(password, user.password);
    if (!comparePass) {
      return res.fail(400, "Incorrect password.");
    }
    let token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_KEY,
      {
        expiresIn: "24h",
      },
    );
    const userResponse = {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: token,
    };
    return res.success(200, "User login successfully.", userResponse);
  } catch (error) {
    console.log("Login API Error:", error);
    return res.fail(500, "Internal server error");
  }
};
