import { NextResponse } from "next/server";
import { isLiveMode } from "../../../lib/mode";
export const dynamic = "force-dynamic";
export function GET() { return NextResponse.json({ live: isLiveMode() }); }
