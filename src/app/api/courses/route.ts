import { NextResponse } from 'next/server';
import { getPublishedCourses } from '@/lib/db/store';

export async function GET() {
  const courses = getPublishedCourses();
  return NextResponse.json({ success: true, data: courses });
}
