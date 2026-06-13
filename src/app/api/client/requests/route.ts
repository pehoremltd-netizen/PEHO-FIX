import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const requests = await prisma.serviceRequest.findMany({
      where: { clientId: auth.user!.userId },
      include: {
        statusUpdates: { orderBy: { createdAt: 'asc' } },
        assignments: {
          include: { technician: { select: { id: true, skill: true } } },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const filtered = requests.map(r => ({
      id: r.id,
      category: r.category,
      description: r.description,
      location: r.location,
      status: r.status,
      priority: r.priority,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      statusUpdates: r.statusUpdates,
      hasTechnician: r.assignments.length > 0,
    }));

    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch requests' }, { status: 500 });
  }
}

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
