import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const saved = await prisma.savedProperty.findMany({
      where: { clientId: auth.user!.userId },
      include: { property: true },
      orderBy: { createdAt: 'desc' },
    });

    const properties = saved.map(s => ({
      ...s.property,
      images: JSON.parse(s.property.images),
      saved: true,
      savedAt: s.createdAt,
    }));

    return NextResponse.json(properties);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch saved properties' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = requireAuth(request, ['CLIENT']);
  if (auth.response) return auth.response;

  try {
    const { propertyId } = await request.json();

    const existing = await prisma.savedProperty.findUnique({
      where: { clientId_propertyId: { clientId: auth.user!.userId, propertyId } },
    });

    if (existing) {
      await prisma.savedProperty.delete({ where: { id: existing.id } });
      return NextResponse.json({ saved: false });
    }

    await prisma.savedProperty.create({
      data: { clientId: auth.user!.userId, propertyId },
    });

    return NextResponse.json({ saved: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to toggle save' }, { status: 500 });
  }
}
