import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { code } = await request.json();
  const access = process.env.ACCESS_CODE || '';
  const authorized = !!code && code.trim() === access.trim();
  return NextResponse.json({ authorized });
}
