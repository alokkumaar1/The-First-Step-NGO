import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Volunteer from '@/models/Volunteer';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const volunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .limit(1000)
      .lean();

    return NextResponse.json({
      success: true,
      data: volunteers,
      count: volunteers.length,
    });
  } catch (error) {
    console.error('Error fetching volunteers:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch volunteers' },
      { status: 500 }
    );
  }
}



