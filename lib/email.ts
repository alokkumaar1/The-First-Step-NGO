import nodemailer from 'nodemailer';

function getTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Please define EMAIL_USER and EMAIL_PASS environment variables inside .env');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    // Only send email if credentials are configured
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('⚠️ Email not sent: EMAIL_USER or EMAIL_PASS not configured');
      return { success: false, error: 'Email not configured' };
    }

    const transporter = getTransporter();
    const info = await transporter.sendMail({
      from: `"New Life Foundation" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log('✅ Email sent successfully');
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return { success: false, error };
  }
}

export function formatHelpRequestEmail(data: {
  type: string;
  name?: string;
  city: string;
  problem: string;
  phone?: string;
  emergency: boolean;
}) {
  const typeLabel = data.type === 'food' ? 'Food Help' : data.type === 'shelter' ? 'Shelter Help' : 'Harassment Help';
  
  return `
    <h2>New ${typeLabel} Request</h2>
    <p><strong>Type:</strong> ${typeLabel}</p>
    ${data.name ? `<p><strong>Name:</strong> ${data.name}</p>` : '<p><strong>Name:</strong> Anonymous</p>'}
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Problem:</strong> ${data.problem}</p>
    ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
    <p><strong>Emergency:</strong> ${data.emergency ? 'Yes' : 'No'}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

export function formatReportEmail(data: {
  name?: string;
  city: string;
  problem: string;
  phone?: string;
  emergency: boolean;
}) {
  return `
    <h2>New Harassment Report</h2>
    ${data.name ? `<p><strong>Name:</strong> ${data.name}</p>` : '<p><strong>Name:</strong> Anonymous</p>'}
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Problem:</strong> ${data.problem}</p>
    ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
    <p><strong>Emergency:</strong> ${data.emergency ? 'Yes' : 'No'}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

export function formatVolunteerEmail(data: {
  name: string;
  city: string;
  skills: string;
  availability: string;
  phone: string;
}) {
  return `
    <h2>New Volunteer Registration</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Skills:</strong> ${data.skills}</p>
    <p><strong>Availability:</strong> ${data.availability}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

export function formatContactEmail(data: {
  name: string;
  email: string;
  message: string;
}) {
  return `
    <h2>New Contact Message</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

export function formatDonationEmail(data: {
  amount: number;
  name?: string;
  email?: string;
  paymentMethod: string;
}) {
  return `
    <h2>New Donation Received</h2>
    <p><strong>Amount:</strong> ₹${data.amount}</p>
    ${data.name ? `<p><strong>Name:</strong> ${data.name}</p>` : ''}
    ${data.email ? `<p><strong>Email:</strong> ${data.email}</p>` : ''}
    <p><strong>Payment Method:</strong> ${data.paymentMethod}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

