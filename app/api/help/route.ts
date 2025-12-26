import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import HelpRequest from '@/models/HelpRequest';
import { sendEmail, formatHelpRequestEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, name, city, problem, phone, emergency } = body;

    if (!type || !city || !problem) {
      return NextResponse.json(
        { error: 'Type, city, and problem are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const helpRequest = new HelpRequest({
      type,
      name: name || undefined,
      city,
      problem,
      phone: phone || undefined,
      emergency: emergency || false,
    });

    await helpRequest.save();

    // Send email notification (optional)
    try {
      const emailHtml = formatHelpRequestEmail({
        type: type === 'poverty' ? 'food' : 'harassment',
        name,
        city,
        problem,
        phone,
        emergency: emergency || false,
      });
      await sendEmail(
        process.env.EMAIL_USER || '',
        `New ${type === 'poverty' ? 'Poverty' : 'Harassment'} Help Request - New Life Foundation`,
        emailHtml
      );
    } catch (emailError) {
      console.log('Email notification skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Help request submitted successfully', helpRequest },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving help request:', error);
    return NextResponse.json(
      { error: 'Failed to submit help request' },
      { status: 500 }
    );
  }
}


