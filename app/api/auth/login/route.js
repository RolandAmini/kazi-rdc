import connectDB from "@/utils/mongodb";
import PM from "@/models/PM";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await connectDB();

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email et mot de passe requis" },
        { status: 400 }
      );
    }

    const pm = await PM.findOne({ email });
    if (!pm) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 400 }
      );
    }

    const isMatch = await bcrypt.compare(password, pm.password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 400 }
      );
    }

    // ⚠️ Vérification du JWT_SECRET
    const JWT_SECRET = process.env.JWT_SECRET;
    
    if (!JWT_SECRET) {
      console.error("❌ JWT_SECRET is undefined!");
      console.log("Environment variables:", Object.keys(process.env));
      return NextResponse.json(
        { error: "Server configuration error - JWT_SECRET missing" },
        { status: 500 }
      );
    }

    const token = jwt.sign(
      { id: pm._id, email: pm.email, role: "pm" },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: pm._id,
        name: pm.name,
        email: pm.email,
        role: "pm"
      }
    }, { status: 200 });

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Server error", details: error.message },
      { status: 500 }
    );
  }
}