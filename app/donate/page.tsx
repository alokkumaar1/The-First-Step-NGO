'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Donate() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<'qr' | 'card'>('qr');
  const [loading, setLoading] = useState(false);
  const [qrImageError, setQrImageError] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    name: '',
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'qr') {
      // For QR payments, just save the donation
      setLoading(true);
      try {
        const response = await fetch('/api/donate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: parseFloat(formData.amount),
            name: formData.name || undefined,
            method: 'QR',
          }),
        });

        if (response.ok) {
          router.push('/thank-you');
        } else {
          alert('Failed to process donation. Please try again.');
        }
      } catch (error) {
        alert('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    } else {
      // For card payments (fake), just save and redirect
      setLoading(true);
      try {
        const response = await fetch('/api/donate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: parseFloat(formData.amount),
            name: formData.name || undefined,
            method: 'Card',
          }),
        });

        if (response.ok) {
          router.push('/thank-you');
        } else {
          alert('Failed to process donation. Please try again.');
        }
      } catch (error) {
        alert('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="py-12 px-4 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-4">
            Make a Donation
          </h1>
          <p className="text-xl text-gray-700">
            Your contribution helps us support those in need and fight against poverty and harassment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Payment Method Selection */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-xl p-6 border border-gray-100 backdrop-blur-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Choose Payment Method</h2>
              <div className="space-y-4">
                <button
                  onClick={() => setPaymentMethod('qr')}
                  className={`w-full p-4 rounded-lg border-2 transition-colors ${
                    paymentMethod === 'qr'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">QR Code Payment</span>
                    {paymentMethod === 'qr' && (
                      <span className="text-primary-600">✓</span>
                    )}
                  </div>
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-4 rounded-lg border-2 transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-300 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-900">Card Payment</span>
                    {paymentMethod === 'card' && (
                      <span className="text-primary-600">✓</span>
                    )}
                  </div>
                </button>
              </div>
            </div>

            {paymentMethod === 'qr' && (
              <div className="bg-white rounded-xl shadow-xl p-6 border border-gray-100 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Scan QR Code</h3>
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
                <p className="text-sm text-gray-600 text-center mb-2">
                  Scan this QR code with Google Pay or any UPI app to complete the donation
                </p>
                <p className="text-xs text-gray-500 text-center">
                  After scanning, enter the amount and complete the payment
                </p>
              </div>
            )}
          </div>

          {/* Donation Form */}
          <div className="bg-white rounded-xl shadow-xl p-8 border border-gray-100 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                  Donation Amount (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="amount"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="input-field"
                  placeholder="Enter amount"
                  min="1"
                  step="1"
                  required
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name (Optional)
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                  placeholder="your.email@example.com"
                />
              </div>

              {paymentMethod === 'card' && (
                <>
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="input-field"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        value={formData.expiryDate}
                        onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        className="input-field"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        value={formData.cvv}
                        onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                        className="input-field"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-2">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      id="cardName"
                      value={formData.cardName}
                      onChange={(e) => setFormData({ ...formData, cardName: e.target.value })}
                      className="input-field"
                      placeholder="Name as on card"
                    />
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Note:</strong> Please Write Your Full Details so we can verify your donation.
                    </p>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : paymentMethod === 'qr' ? 'Confirm Donation' : 'Donate Now'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 bg-primary-50 rounded-xl p-6 text-center">
          <p className="text-gray-700">
            <strong>Thank you for your generosity!</strong> Your donation helps us continue our mission 
            to fight poverty and support harassment victims.
          </p>
        </div>
      </div>
    </div>
  );
}

