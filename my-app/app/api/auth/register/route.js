// app/api/auth/register/route.js
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password, role = "employee",firstname,lastname,nic,dob,address,phone } = await req.json();

    const client = await clientPromise;
    const db = client.db("TireShop");

    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      return Response.json(
        { success: false, message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.collection("users").insertOne({
      firstname,
      lastname,
      phone,
      address,
      dob,
      nic,
      email,
      password: hashedPassword,
      role,
      blocked: false,
      createdAt: new Date(),
    });

    return Response.json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
