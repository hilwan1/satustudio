import { NextResponse } from "next/server";
import { inquiryController } from "@/controllers/InquiryController";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        errors: {},
        statusMessage: "Format data permintaan tidak valid.",
      },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        errors: {},
        statusMessage: "Isi brief harus berupa objek JSON.",
      },
      { status: 400 },
    );
  }

  const result = inquiryController.submit(body as Record<string, unknown>);
  return NextResponse.json(result, { status: result.ok ? 200 : 422 });
}
