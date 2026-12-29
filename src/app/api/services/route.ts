import { NextResponse } from 'next/server';
import { getPublishedServices, getPublishedServiceCategories } from '@/lib/db/store';

export async function GET() {
  const services = getPublishedServices();
  const categories = getPublishedServiceCategories();
  return NextResponse.json({
    success: true,
    data: { categories, services },
  });
}
