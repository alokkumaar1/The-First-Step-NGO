import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Volunteer from '@/models/Volunteer';
import { sendEmail, formatVolunteerEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, city, skills, availability, phone } = body;

    if (!name || !city || !skills || !availability || !phone) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const volunteer = new Volunteer({
      name,
      city,
      skills,
      availability,
      phone,
    });

    await volunteer.save();

    // Send email notification (optional)
    try {
      const emailHtml = formatVolunteerEmail({
        name,
        city,
        skills,
        availability,
        phone,
      });
      await sendEmail(
        process.env.EMAIL_USER || '',
        'New Volunteer Registration - New Life Foundation',
        emailHtml
      );
    } catch (emailError) {
      console.log('Email notification skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Volunteer registration successful', volunteer },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving volunteer:', error);
    return NextResponse.json(
      { error: 'Failed to register volunteer' },
      { status: 500 }
    );
  }
}


