import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyPassword,
} from "@/lib/adminAuth";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { userId, password } = await req.json();

    if (!userId?.trim() || !password) {
      return NextResponse.json(
        { error: "User ID and password are required." },
        { status: 400 }
      );
    }

   const admin = (await AdminUser.findOne({
      userId: String(userId).trim().toLowerCase(),
      isActive: true,
    }).lean()) as {
      userId: string;
      name: string;
      passwordHash: string;
      role?: string;
    } | null;

    if (!admin || !verifyPassword(String(password), admin.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid User ID or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken({
      userId: admin.userId,
      name: admin.name,
      role: admin.role || "admin",
    });

    const res = NextResponse.json({
      authenticated: true,
      admin: { userId: admin.userId, name: admin.name, role: admin.role || "admin" },
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return res;
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}