import { NextResponse } from "next/server";
// Hoc vien tick mon thi tren Google Sheet, khong tick tren app nua.
export async function POST() {
  return NextResponse.json({ error: "Học viên tick môn thi trên Google Sheet, không tick trên app." }, { status: 410 });
}
