import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { generateAvatar } from '@/lib/avatar';

export async function POST(request: Request) {
  try {
    const { skill, location, experience, phone, gender } = await request.json();

    if (!skill || !location || !experience || !phone || !gender) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const { dataUri, style } = generateAvatar(gender);

    const technician = await prisma.technician.create({
      data: {
        skill,
        location,
        experience,
        phone,
        gender,
        avatarStyle: style,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      message: 'Registration submitted for review. You will be notified upon approval.',
      avatarImage: dataUri,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
