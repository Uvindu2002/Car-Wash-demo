import { NextResponse } from "next/server";

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ContactPayload>;

  const requiredFields: (keyof ContactPayload)[] = ["name", "email", "message"];
  const missing = requiredFields.filter((field) => !body[field]);

  if (missing.length > 0) {
    return NextResponse.json(
      { success: false, message: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Message received. We'll get back to you within one business day.",
  });
}
