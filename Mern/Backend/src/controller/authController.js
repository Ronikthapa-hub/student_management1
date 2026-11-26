import expressAsyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../schema/model.js";
import { isMailConfigured, sendEmail } from "../utils/sendMail.js";

const makeToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export const signup = expressAsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("name, email and password are required");
  }
  if (password.length < 6) {
    res.status(400);
    throw new Error("password must be at least 6 characters");
  }
  if (await User.findOne({ email: email.toLowerCase() })) {
    res.status(409);
    throw new Error("An account with this email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    result: { token: makeToken(user._id), user: publicUser(user) },
  });
});

export const login = expressAsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select(
    "+password",
  );
  const isValid = user && (await bcrypt.compare(password, user.password));
  if (!isValid) {
    res.status(401); // login failed
    throw new Error("Incorrect email or password");
  }

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    result: { token: makeToken(user._id), user: publicUser(user) },
  });
});

export const myProfile = expressAsyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile read successfully",
    result: publicUser(req.user),
  });
});

export const changePassword = expressAsyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error("current and new password are required");
  }
  if (newPassword.length < 6) {
    res.status(400);
    throw new Error("new password must be at least 6 characters");
  }

  const user = await User.findById(req.user._id).select("+password");
  if (!(await bcrypt.compare(currentPassword, user.password))) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.status(200).json({
    success: true,
    message: "Password updated successfully",
  });
});

// Step 1 of reset: user gives email, we mail a link that is valid for 15 minutes.
// The link token is signed with JWT_SECRET + the current password hash,
// so it stops working as soon as the password changes (one-time use).
export const forgotPassword = expressAsyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400);
    throw new Error("email is required");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select(
    "+password",
  );

  if (user) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET + user.password, {
      expiresIn: "15m",
    });
    const clientUrl = (process.env.CLIENT_URL || "http://localhost:5173").split(",")[0].trim();
    const link = `${clientUrl}/reset-password/${token}`;

    const sent = await sendEmail({
      to: user.email,
      subject: "Reset your password",
      html: `<p>Hi ${user.name},</p>
             <p>Click the link below to choose a new password. It is valid for 15 minutes.</p>
             <p><a href="${link}">Reset password</a></p>
             <p>If you did not ask for this, you can ignore this email.</p>`,
    });

    // no SMTP set up (local development): show the link in the server console
    if (!sent && !isMailConfigured()) {
      console.log(`\n[Password reset link for ${user.email}]\n${link}\n`);
    }
  }

  // same answer whether or not the email exists, so nobody can probe for accounts
  res.status(200).json({
    success: true,
    message: "If that email is registered, a reset link has been sent",
  });
});

// Step 2 of reset: user opens the link and sends a new password
export const resetPassword = expressAsyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!password || password.length < 6) {
    res.status(400);
    throw new Error("password must be at least 6 characters");
  }

  const decoded = jwt.decode(token);
  const user = decoded?.id
    ? await User.findById(decoded.id).select("+password")
    : null;

  try {
    if (!user) throw new Error("no user");
    jwt.verify(token, process.env.JWT_SECRET + user.password);
  } catch (error) {
    res.status(400);
    throw new Error("Reset link is invalid or has expired");
  }

  user.password = await bcrypt.hash(password, 10);
  await user.save();

  res.status(200).json({
    success: true,
    message: "Password reset successfully, you can log in now",
  });
});
