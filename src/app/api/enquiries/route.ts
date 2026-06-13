import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function POST(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const { propertyId, message } = await request.json();

    if (!propertyId || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    const enquiry = await prisma.propertyEnquiry.create({
      data: {
        clientId: auth.user!.userId,
        propertyId,
        message,
      },
    });

    return NextResponse.json(enquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 });
  }
}
