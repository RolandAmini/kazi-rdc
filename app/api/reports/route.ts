import clientPromise from "@/utils/mongodb";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const client = await clientPromise;
  const db = client.db("kazi_rdc");

  const result = await db.collection("reports").insertOne({
    ...body,
    syncedAt: new Date(),
  });

  return NextResponse.json({ ok: true, id: result.insertedId });
}
