import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const platformInfo = `
PEHOFIX is a premium facility management and property sales platform.
We offer:
- Property sales: Houses, land, and commercial properties across Nigeria (Lagos, Abuja, Enugu, Ogun)
- Facility services: Plumbing, electrical, HVAC, cleaning, painting, carpentry, landscaping, and general maintenance
- Verified technicians for all service needs
- Property enquiry and inspection booking

Key facts:
- Admin email: admin@pehofix.com
- Properties available for enquiry (no direct online purchase)
- Service requests require a client account
- Technician registration is open but requires admin approval
- Client accounts enable service requests, property saving, and enquiry tracking
`;

export async function POST(request: Request) {
  try {
    const { message, sessionId } = await request.json();

    if (!message || !sessionId) {
      return NextResponse.json({ error: 'Message and sessionId required' }, { status: 400 });
    }

    const userMessage = message.toLowerCase();

    const savedMessage = await prisma.chatMessage.create({
      data: { sessionId, role: 'USER', content: message },
    });

    let reply = '';

    if (userMessage.includes('property') || userMessage.includes('house') || userMessage.includes('land') || userMessage.includes('commercial') || userMessage.includes('buy')) {
      const count = await prisma.property.count({ where: { status: 'AVAILABLE' } });
      const types = await prisma.property.findMany({ select: { type: true }, distinct: ['type'] });
      const cities = await prisma.property.findMany({ select: { city: true }, distinct: ['city'] });
      const typeList = types.map(t => t.type.toLowerCase()).join(', ');
      const cityList = cities.map(c => c.city).join(', ');
      reply = `We currently have ${count} available properties. Types available: ${typeList}. Locations: ${cityList}. Would you like to browse our listings or enquire about a specific property?`;
    } else if (userMessage.includes('service') || userMessage.includes('repair') || userMessage.includes('fix') || userMessage.includes('maintenance') || userMessage.includes('plumb') || userMessage.includes('electric') || userMessage.includes('clean')) {
      reply = 'We offer facility services including: Plumbing, Electrical, HVAC, Cleaning, Painting, Carpentry, Landscaping, and General Maintenance. To request a service, please create a client account and submit a service request form.';
    } else if (userMessage.includes('technician') || userMessage.includes('artisan') || userMessage.includes('worker')) {
      const active = await prisma.technician.count({ where: { status: 'ACTIVE' } });
      reply = `We have ${active} verified technicians available across various skill categories. You can register as a technician through our registration form. Applications require admin review and approval.`;
    } else if (userMessage.includes('register') || userMessage.includes('sign up') || userMessage.includes('account') || userMessage.includes('signup')) {
      reply = 'You can create a client account from the "Get Started" button on our website. For technician registration, use the "Join as Technician" link in our footer.';
    } else if (userMessage.includes('contact') || userMessage.includes('phone') || userMessage.includes('email') || userMessage.includes('reach')) {
      reply = 'You can reach us via email at info@pehofix.com or call +234 800 000 0000. Our office is located in Lagos, Nigeria.';
    } else if (userMessage.includes('price') || userMessage.includes('cost') || userMessage.includes('expensive') || userMessage.includes('afford')) {
      reply = 'Our property prices vary by location, type, and size. We have listings ranging from ₦25M for land plots to luxury properties over ₦800M. Visit our Properties page to browse with price filters.';
    } else if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey') || userMessage.includes('good')) {
      reply = 'Hello! Welcome to PEHOFIX. I can help you with information about properties, services, technicians, and more. What would you like to know?';
    } else if (userMessage.includes('enquiry') || userMessage.includes('inspect') || userMessage.includes('visit') || userMessage.includes('viewing')) {
      reply = 'To enquire about a property or book an inspection, you need a client account. Once logged in, you can submit an enquiry on any property listing page. Our team will get back to you promptly.';
    } else if (userMessage.includes('dashboard')) {
      reply = 'Clients and admins have dedicated dashboards. Clients can track service requests, view enquiry history, and manage saved properties. Admins have full control over listings, services, users, and workforce management.';
    } else {
      reply = `I'm your PEHOFIX assistant. I can help you with information about our properties, facility services, technician registration, and platform features. ${platformInfo.substring(0, 200)} Is there something specific you'd like to know?`;
    }

    await prisma.chatMessage.create({
      data: { sessionId, role: 'ASSISTANT', content: reply },
    });

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json({ error: 'Chatbot error' }, { status: 500 });
  }
}
