import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const donations = await Donation.find()
      .sort({ createdAt: -1 })
      .limit(1000)
      .lean();

    // Calculate total donations
    const total = donations.reduce((sum, donation) => sum + (donation.amount || 0), 0);

    return NextResponse.json({
      success: true,
      data: donations,
      count: donations.length,
      total,
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch donations' },
      { status: 500 }
    );
  }
}



