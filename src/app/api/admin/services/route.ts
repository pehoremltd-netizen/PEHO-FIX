import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const where: any = {};
    if (status) where.status = status;

    const requests = await prisma.serviceRequest.findMany({
      where,
      include: {
        client: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } },
        assignments: {
          include: { technician: { select: { id: true, skill: true, location: true, phone: true } } },
        },
        statusUpdates: { orderBy: { createdAt: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(requests);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch service requests' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const { id, status, note } = await request.json();

    const serviceRequest = await prisma.serviceRequest.update({
      where: { id },
      data: { status },
    });

    await prisma.serviceStatusUpdate.create({
      data: { requestId: id, status, note: note || `Status updated to ${status}` },
    });

    if (status === 'COMPLETED') {
      const assignment = await prisma.serviceAssignment.findFirst({
        where: { requestId: id, completedAt: null },
      });
      if (assignment) {
        await prisma.serviceAssignment.update({
          where: { id: assignment.id },
          data: { completedAt: new Date() },
        });
        await prisma.technician.update({
          where: { id: assignment.technicianId },
          data: { completedJobs: { increment: 1 } },
        });
      }
    }

    return NextResponse.json(serviceRequest);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update service request' }, { status: 500 });
  }
}
