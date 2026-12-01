import { NextResponse } from "next/server";

import { readCountry } from "@/lib/countries";

/**
 * The visitor's country, as reported by the hosting platform. The contact
 * form calls this to pre-select the country and the budget currency, which
 * keeps the contact page itself static.
 */
export function GET(request: Request) {
  return NextResponse.json(
    { country: readCountry(request.headers) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
