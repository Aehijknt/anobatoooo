import { NextResponse } from "next/server";
import { db } from "../../portal/lib/db";

export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT 
        bookings.booking_id,
        bookings.guest_name,
        bookings.check_in,
        bookings.check_out,
        bookings.total_price,
        bookings.booking_status,
        room_types.type_name
      FROM bookings
      JOIN rooms ON bookings.room_id = rooms.room_id
      JOIN room_types ON rooms.type_id = room_types.type_id
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Database error" },
      { status: 500 }
    );
  }
}