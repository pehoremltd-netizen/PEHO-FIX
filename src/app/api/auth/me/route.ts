import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function GET(request: Request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return NextResponse.json(null, { status: 200 });
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: user.userId },
    select: { id: true, email: true, firstName: true, lastName: true, role: true, phone: true, createdAt: true },
  });

  if (!dbUser) {
    return NextResponse.json(null, { status: 200 });
  }

  return NextResponse.json({ user: dbUser });
}
