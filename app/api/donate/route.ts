import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Donation from '@/models/Donation';
import { sendEmail, formatDonationEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, name, method } = body;

    if (!amount || !method) {
      return NextResponse.json(
        { error: 'Amount and payment method are required' },
        { status: 400 }
      );
    }

    // Validate method
    if (method !== 'QR' && method !== 'Card') {
      return NextResponse.json(
        { error: 'Method must be either QR or Card' },
        { status: 400 }
      );
    }

    await connectDB();

    const donation = new Donation({
      amount: parseFloat(amount),
      name: name || undefined,
      method: method as 'QR' | 'Card',
    });

    await donation.save();

    // Send email notification (optional)
    try {
      const emailHtml = formatDonationEmail({
        amount: parseFloat(amount),
        name,
        email: undefined,
        paymentMethod: method,
      });
      await sendEmail(
        process.env.EMAIL_USER || '',
        'New Donation Received - New Life Foundation',
        emailHtml
      );
    } catch (emailError) {
      console.log('Email notification skipped');
    }

    return NextResponse.json(
      { success: true, message: 'Donation recorded successfully', donation },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error saving donation:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process donation' },
      { status: 500 }
    );
  }
}


