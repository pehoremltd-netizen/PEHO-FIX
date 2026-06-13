import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const enquiries = await prisma.propertyEnquiry.findMany({
      where: { clientId: auth.user!.userId },
      include: {
        property: { select: { id: true, title: true, type: true, price: true, location: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(enquiries);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch enquiries' }, { status: 500 });
  }
}
