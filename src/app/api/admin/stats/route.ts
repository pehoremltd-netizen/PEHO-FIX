import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['ADMIN']);
  if (auth.response) return auth.response;

  try {
    const [totalProperties, activeProperties, totalRequests, pendingRequests, activeTechnicians, pendingTechnicians, totalClients, totalEnquiries] = await Promise.all([
      prisma.property.count(),
      prisma.property.count({ where: { status: 'AVAILABLE' } }),
      prisma.serviceRequest.count(),
      prisma.serviceRequest.count({ where: { status: 'PENDING' } }),
      prisma.technician.count({ where: { status: 'ACTIVE' } }),
      prisma.technician.count({ where: { status: 'PENDING' } }),
      prisma.user.count({ where: { role: 'CLIENT' } }),
      prisma.propertyEnquiry.count(),
    ]);

    const completedJobs = await prisma.serviceRequest.count({ where: { status: 'COMPLETED' } });
    const recentRequests = await prisma.serviceRequest.count({
      where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
    });

    return NextResponse.json({
      totalProperties,
      activeListings: activeProperties,
      totalRequests,
      pendingRequests,
      activeTechnicians,
      pendingTechnicians,
      totalClients,
      totalEnquiries,
      completedJobs,
      recentRequests,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
