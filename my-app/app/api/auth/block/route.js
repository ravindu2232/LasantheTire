// app/api/auth/block/route.js
import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const { email, blockStatus } = await req.json();

    const client = await clientPromise;
    const db = client.db("TireShop");

    await db.collection("users").updateOne(
      { email },
      { $set: { blocked: blockStatus } }
    );

    return Response.json({
      success: true,
      message: blockStatus ? "User blocked" : "User unblocked",
    });
  } catch (error) {
    return Response.json({ success: false, message: error.message }, { status: 500 });
  }
}
