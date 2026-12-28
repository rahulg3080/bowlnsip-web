import crypto from "crypto";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env.local");
  process.exit(1);
}

const ADMIN_USER_ID = process.env.ADMIN_USER_ID || "admin";
const ADMIN_NAME = process.env.ADMIN_NAME || "Bowl & Sip Admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "BowlNSip@2026";

function hashPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(plainPassword, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

const AdminUser =
  mongoose.models.AdminUser ||
  mongoose.model(
    "AdminUser",
    new mongoose.Schema(
      {
        userId: { type: String, required: true, unique: true, lowercase: true, trim: true },
        name: { type: String, required: true },
        passwordHash: { type: String, required: true },
        role: { type: String, default: "admin" },
        isActive: { type: Boolean, default: true },
      },
      { timestamps: true }
    )
  );

async function run() {
  await mongoose.connect(MONGODB_URI);

  const passwordHash = hashPassword(ADMIN_PASSWORD);

  await AdminUser.findOneAndUpdate(
    { userId: ADMIN_USER_ID.toLowerCase() },
    {
      $set: {
        name: ADMIN_NAME,
        passwordHash,
        role: "admin",
        isActive: true,
      },
    },
    { upsert: true, new: true }
  );

  console.log(`Admin user '${ADMIN_USER_ID}' saved with encrypted password hash.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});