'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function ThankYou() {
  const [qrImageError, setQrImageError] = useState(false);
  return (
    <div className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Thank You!
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Thank you for supporting New Life Foundation
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Your generous donation makes a real difference in the lives of those we serve. 
            Every contribution helps us provide food, shelter, support, and hope to people in need.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We are grateful for your support and commitment to creating a better world. 
            Together, we can fight poverty, end harassment, and restore dignity.
          </p>
        </div>

        <div className="bg-primary-50 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">QR Code for Future Donations</h2>
          <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center mb-4">
            <div className="bg-white p-4 rounded-lg shadow-md relative">
              {!qrImageError ? (
                <Image
                  src="/qr-code.png"
                  alt="Donation QR Code - Google Pay"
                  width={256}
                  height={256}
                  className="w-64 h-64 object-contain"
                  priority
                  onError={() => setQrImageError(true)}
                />
              ) : (
                <div className="w-64 h-64 flex flex-col items-center justify-center">
                  <svg className="w-32 h-32 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  <p className="text-sm text-gray-500 text-center px-4">
                    QR Code Image nahi mil raha
                    <br />
                    <span className="text-xs">Please add <code className="bg-gray-200 px-1 rounded">qr-code.png</code> to <code className="bg-gray-200 px-1 rounded">public</code> folder</span>
                  </p>
                </div>
              )}
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center">
            Save this QR code for easy future donations
          </p>
          <p className="text-xs text-gray-500 text-center mt-2">
            Scan with Google Pay or any UPI app
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Return to Home
          </Link>
          <Link href="/donate" className="btn-outline">
            Donate Again
          </Link>
        </div>
      </div>
    </div>
  );
}


