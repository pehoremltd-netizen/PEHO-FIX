import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const assignments = await prisma.serviceAssignment.findMany({
      include: {
        request: { select: { id: true, category: true, description: true, status: true, location: true, createdAt: true } },
        technician: { select: { id: true, skill: true, location: true } },
      },
      orderBy: { assignedAt: 'desc' },
    });
    return NextResponse.json(assignments);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch assignments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const { requestId, technicianId } = await request.json();

    const serviceRequest = await prisma.serviceRequest.update({
      where: { id: requestId },
      data: { status: 'ASSIGNED' },
    });

    const assignment = await prisma.serviceAssignment.create({
      data: { requestId, technicianId },
    });

    await prisma.serviceStatusUpdate.create({
      data: {
        requestId,
        status: 'ASSIGNED',
        note: 'Technician has been assigned to this request.',
      },
    });

    await prisma.technician.update({
      where: { id: technicianId },
      data: { totalJobs: { increment: 1 } },
    });

    return NextResponse.json(assignment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create assignment' }, { status: 500 });
  }
}
