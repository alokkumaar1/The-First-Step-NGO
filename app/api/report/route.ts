import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Report from '@/models/Report';
import { sendEmail, formatReportEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, city, message, phone, anonymous } = body;

    if (!city || !message) {
      return NextResponse.json(
        { error: 'City and message are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const report = new Report({
      name: name || undefined,
      city,
      message,
      phone: phone || undefined,
      anonymous: anonymous || false,
    });

    await report.save();

    // Send email notification (optional)
    try {
      const emailHtml = formatReportEmail({
        name,
        city,
        problem: message,
        phone,
        emergency: false,
      });
      await sendEmail(
        process.env.EMAIL_USER || '',
        'New Harassment Report - New Life Foundation',
        emailHtml
      );
    } catch (emailError) {
      console.log('Email notification skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Report submitted successfully', report },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving report:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit report' },
      { status: 500 }
    );
  }
}


