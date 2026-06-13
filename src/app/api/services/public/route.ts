import { NextResponse } from 'next/server';

const services = [
  { id: 'plumbing', title: 'Plumbing', description: 'Professional plumbing solutions including repairs, installations, and maintenance for residential and commercial properties.', icon: 'plumbing' },
  { id: 'electrical', title: 'Electrical', description: 'Comprehensive electrical services from wiring and installations to troubleshooting and upgrades.', icon: 'electrical' },
  { id: 'hvac', title: 'HVAC Services', description: 'Heating, ventilation, and air conditioning services for optimal indoor climate control.', icon: 'hvac' },
  { id: 'cleaning', title: 'Cleaning', description: 'Thorough cleaning services for offices, homes, and commercial spaces with eco-friendly products.', icon: 'cleaning' },
  { id: 'painting', title: 'Painting', description: 'Interior and exterior painting services with premium finishes and color consultation.', icon: 'painting' },
  { id: 'carpentry', title: 'Carpentry', description: 'Custom carpentry work including furniture, fixtures, fittings, and structural woodwork.', icon: 'carpentry' },
  { id: 'landscaping', title: 'Landscaping', description: 'Landscape design and maintenance for beautiful outdoor spaces that enhance property value.', icon: 'landscaping' },
  { id: 'general', title: 'General Maintenance', description: 'General property maintenance services for all your facility repair and upkeep needs.', icon: 'general' },
];

export async function GET() {
  return NextResponse.json(services);
}
