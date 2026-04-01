import { getSession, destroySession } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const session = await getSession();
  
  if (!session) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    );
  }
  
  return NextResponse.json({ user: session });
}

export async function DELETE(request: NextRequest) {
  await destroySession();
  return NextResponse.json({ success: true });
}