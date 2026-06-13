import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const technicians = await prisma.technician.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(technicians);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch technicians' }, { status: 500 });
  }
}
