import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Contact from '@/models/Contact';
import { sendEmail, formatContactEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const contact = new Contact({
      name,
      email,
      message,
    });

    await contact.save();

    // Send email notification (optional)
    try {
      const emailHtml = formatContactEmail({ name, email, message });
      await sendEmail(
        process.env.EMAIL_USER || '',
        'New Contact Message - New Life Foundation',
        emailHtml
      );
    } catch (emailError) {
      console.log('Email notification skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Message sent successfully', contact },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving contact:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}


