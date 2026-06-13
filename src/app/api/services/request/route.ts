import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const { category, description, location } = await request.json();

    if (!category || !description || !location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        clientId: auth.user!.userId,
        category,
        description,
        location,
        status: 'PENDING',
      },
    });

    await prisma.serviceStatusUpdate.create({
      data: {
        requestId: serviceRequest.id,
        status: 'PENDING',
        note: 'Service request submitted and pending review.',
      },
    });

    return NextResponse.json(serviceRequest, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create service request' }, { status: 500 });
  }
}
