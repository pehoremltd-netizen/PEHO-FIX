import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const technician = await prisma.technician.update({
      where: { id: params.id },
      data: { status: 'ACTIVE' },
    });
    return NextResponse.json(technician);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to approve technician' }, { status: 500 });
  }
}
