import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import users from "../data/users";

export const login = (req: Request, res: Response) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const token = jwt.sign(user, "secretkey", {
    expiresIn: "1h",
  });

  res.json({
    token,
    user,
  });
};
