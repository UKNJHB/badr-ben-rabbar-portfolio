import { getDatabaseStatus } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(getDatabaseStatus());
}