import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import Contact from '@/models/Contact';
import Report from '@/models/Report';
import Volunteer from '@/models/Volunteer';
import Donation from '@/models/Donation';
import HelpRequest from '@/models/HelpRequest';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('admin_token')?.value;

    if (!verifyToken(token)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await connectDB();

    const [contacts, reports, volunteers, donations, helpRequests] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).limit(100),
      Report.find().sort({ createdAt: -1 }).limit(100),
      Volunteer.find().sort({ createdAt: -1 }).limit(100),
      Donation.find().sort({ createdAt: -1 }).limit(100),
      HelpRequest.find().sort({ createdAt: -1 }).limit(100),
    ]);

    return NextResponse.json({
      contacts,
      reports,
      volunteers,
      donations,
      helpRequests,
    });
  } catch (error) {
    console.error('Error fetching admin data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch data' },
      { status: 500 }
    );
  }
}




