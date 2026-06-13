import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { name, email, phone, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const enquiry = await prisma.contactEnquiry.create({
      data: { name, email, phone, message },
    });

    return NextResponse.json({ message: 'Enquiry submitted successfully. We will get back to you soon.' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 });
  }
}
