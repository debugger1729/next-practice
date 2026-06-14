import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { signAccessToken } from "@/lib/jwt";

export async function POST(req: NextRequest) {
  await connectDB();

  try {
    const { name, email, password } = await req.json();

    const existing = await User.findOne({ email });

    if (existing) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // JWT banao
    const accessToken = await signAccessToken({
      id: user._id.toString(),
      role: user.role ?? "USER",
    });

    const res = NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        data: { user: { id: user._id, name: user.name, email: user.email } },
      },
      { status: 201 },
    );

    res.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60,
      path: "/",
    });

    return res;
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 },
    );
  }
}
