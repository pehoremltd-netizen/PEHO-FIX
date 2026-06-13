import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const serviceRequest = await prisma.serviceRequest.findFirst({
      where: { id: params.id, clientId: auth.user!.userId },
      include: {
        statusUpdates: { orderBy: { createdAt: 'asc' } },
        assignments: {
          include: { technician: { select: { id: true, skill: true } } },
        },
      },
    });

    if (!serviceRequest) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    return NextResponse.json({
      ...serviceRequest,
      hasTechnician: serviceRequest.assignments.length > 0,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch request' }, { status: 500 });
  }
}
