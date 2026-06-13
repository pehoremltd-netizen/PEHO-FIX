import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const technicians = await prisma.technician.findMany({
      where: { status: 'ACTIVE' },
    });

    const totalJobs = technicians.reduce((sum, t) => sum + t.completedJobs, 0);
    const skillCounts: Record<string, number> = {};
    technicians.forEach(t => {
      skillCounts[t.skill] = (skillCounts[t.skill] || 0) + 1;
    });

    return NextResponse.json({
      total: technicians.length,
      totalJobs,
      skills: Object.entries(skillCounts).map(([skill, count]) => ({ skill, count })),
      avatars: technicians.map(t => ({
        avatarStyle: t.avatarStyle,
        gender: t.gender,
        skill: t.skill,
      })),
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch technicians' }, { status: 500 });
  }
}
