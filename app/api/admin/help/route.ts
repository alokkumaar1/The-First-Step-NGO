import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import HelpRequest from '@/models/HelpRequest';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const helpRequests = await HelpRequest.find()
      .sort({ createdAt: -1 })
      .limit(1000)
      .lean();

    return NextResponse.json({
      success: true,
      data: helpRequests,
      count: helpRequests.length,
    });
  } catch (error) {
    console.error('Error fetching help requests:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch help requests' },
      { status: 500 }
    );
  }
}



