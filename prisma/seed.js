const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const clientPassword = await bcrypt.hash('Client@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@pehofix.com' },
    update: {},
    create: {
      email: 'admin@pehofix.com',
      password: adminPassword,
      firstName: 'System',
      lastName: 'Admin',
      phone: '+2348000000001',
      role: 'ADMIN',
    },
  });

  const client = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      password: clientPassword,
      firstName: 'James',
      lastName: 'Wilson',
      phone: '+2348000000002',
      role: 'CLIENT',
    },
  });

  const properties = [
    {
      title: 'Luxury 4-Bedroom Villa in Ikoyi',
      type: 'HOUSE',
      price: 450000000,
      location: '17A Thompson Avenue, Ikoyi, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'A stunning contemporary villa featuring 4 en-suite bedrooms, a private pool, manicured gardens, and 24-hour security. Located in the heart of Ikoyi, this property offers the ultimate luxury living experience with proximity to top restaurants, schools, and business districts.',
      images: '["/images/properties/prop-1.jpg"]',
      bedrooms: 4,
      bathrooms: 5,
      area: 650,
      status: 'AVAILABLE',
      featured: true,
    },
    {
      title: 'Modern 3-Bedroom Apartment in Victoria Island',
      type: 'HOUSE',
      price: 280000000,
      location: '42A Adeola Odeku Street, Victoria Island, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'A beautifully designed 3-bedroom apartment on the 12th floor with panoramic ocean views. Features include a state-of-the-art kitchen, spacious living area, gym access, and 2 dedicated parking spaces.',
      images: '["/images/properties/prop-2.jpg"]',
      bedrooms: 3,
      bathrooms: 3,
      area: 320,
      status: 'AVAILABLE',
      featured: true,
    },
    {
      title: 'Prime Commercial Plot in Lekki Phase 1',
      type: 'LAND',
      price: 180000000,
      location: 'Lekki Phase 1, Lekki, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'A prime commercial land plot in the prestigious Lekki Phase 1 area. Perfect for retail development, office complex, or mixed-use property. All necessary permits and title documents are available.',
      images: '["/images/properties/prop-3.jpg"]',
      bedrooms: null,
      bathrooms: null,
      area: 1200,
      status: 'AVAILABLE',
      featured: true,
    },
    {
      title: 'Executive 5-Bedroom Duplex in Asokoro',
      type: 'HOUSE',
      price: 350000000,
      location: '11B Yakubu Gowon Crescent, Asokoro, Abuja',
      city: 'Abuja',
      state: 'FCT',
      description: 'An exquisite 5-bedroom duplex with modern architecture and premium finishes. Features include a home theatre, study, servant quarters, rooftop terrace, and a 3-car garage.',
      images: '["/images/properties/prop-4.jpg"]',
      bedrooms: 5,
      bathrooms: 6,
      area: 780,
      status: 'AVAILABLE',
      featured: true,
    },
    {
      title: 'Commercial Warehouse in Ikeja Industrial Area',
      type: 'COMMERCIAL',
      price: 120000000,
      location: 'Ikeja Industrial Estate, Ikeja, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'A spacious warehouse facility in the industrial heart of Lagos. Features include 8m ceiling height, loading docks, office space, 24-hour security, and easy access to major highways.',
      images: '["/images/properties/prop-5.jpg"]',
      bedrooms: null,
      bathrooms: 2,
      area: 2000,
      status: 'AVAILABLE',
      featured: false,
    },
    {
      title: 'Agricultural Land in Ogun State',
      type: 'LAND',
      price: 45000000,
      location: 'Abeokuta - Lagos Expressway, Ogun State',
      city: 'Abeokuta',
      state: 'Ogun',
      description: 'Fertile agricultural land suitable for crop farming, livestock, or agro-processing. The land is easily accessible via the expressway and has a natural water source.',
      images: '["/images/properties/prop-6.jpg"]',
      bedrooms: null,
      bathrooms: null,
      area: 5000,
      status: 'AVAILABLE',
      featured: false,
    },
    {
      title: 'Luxury Retail Space in The Palms Mall',
      type: 'COMMERCIAL',
      price: 520000000,
      location: 'The Palms Shopping Mall, Lekki, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'A premium retail space in one of Lagos\' most popular shopping destinations. High foot traffic, excellent visibility, and modern fit-out included.',
      images: '["/images/properties/prop-7.jpg"]',
      bedrooms: null,
      bathrooms: 1,
      area: 250,
      status: 'AVAILABLE',
      featured: false,
    },
    {
      title: '4-Bedroom Terrace in Banana Island',
      type: 'HOUSE',
      price: 690000000,
      location: 'Banana Island, Ikoyi, Lagos',
      city: 'Lagos',
      state: 'Lagos',
      description: 'Ultra-luxury 4-bedroom terrace duplex on Banana Island. World-class finishes, private elevator, infinity pool, smart home automation, and 24-hour concierge service.',
      images: '["/images/properties/prop-8.jpg"]',
      bedrooms: 4,
      bathrooms: 5,
      area: 550,
      status: 'AVAILABLE',
      featured: false,
    },
    {
      title: 'Office Complex in Central Business District',
      type: 'COMMERCIAL',
      price: 850000000,
      location: 'CBD, Abuja',
      city: 'Abuja',
      state: 'FCT',
      description: 'A Grade-A office complex in Abuja\'s central business district. Fully air-conditioned, generator backup, ample parking, and security. Suitable for corporate headquarters.',
      images: '["/images/properties/prop-9.jpg"]',
      bedrooms: null,
      bathrooms: 4,
      area: 1500,
      status: 'AVAILABLE',
      featured: false,
    },
    {
      title: 'Residential Land Plot in Enugu',
      type: 'LAND',
      price: 25000000,
      location: 'Independence Layout, Enugu',
      city: 'Enugu',
      state: 'Enugu',
      description: 'Well-located residential plot in the desirable Independence Layout area. Suitable for building a family home. Good road access, drainage, and nearby amenities.',
      images: '["/images/properties/prop-10.jpg"]',
      bedrooms: null,
      bathrooms: null,
      area: 600,
      status: 'AVAILABLE',
      featured: false,
    },
  ];

  for (const property of properties) {
    await prisma.property.create({ data: property });
  }

  console.log('Seed data created successfully');
  console.log(`Admin: admin@pehofix.com / Admin@123`);
  console.log(`Client: client@example.com / Client@123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
