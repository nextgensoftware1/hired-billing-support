import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/CostROIcalculator") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/costroicalculator";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/CostROIcalculator",
};
