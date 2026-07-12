import { NextResponse } from "next/server";

export type BookingPayload = {
  name: string;
  phone: string;
  email: string;
  vehicleType: string;
  vehicleModel: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<BookingPayload>;

  const requiredFields: (keyof BookingPayload)[] = [
    "name",
    "phone",
    "email",
    "vehicleType",
    "vehicleModel",
    "service",
    "date",
    "time",
  ];
  const missing = requiredFields.filter((field) => !body[field]);

  if (missing.length > 0) {
    return NextResponse.json(
      { success: false, message: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const confirmationCode = `CS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  return NextResponse.json({
    success: true,
    confirmationCode,
    message: "Booking received. We'll send a confirmation shortly.",
  });
}
