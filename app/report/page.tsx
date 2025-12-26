'use client';

import { useState } from 'react';
import MessageAlert from '@/components/MessageAlert';

export default function Report() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    city: '',
    message: '',
    phone: '',
    anonymous: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Your report has been submitted. We will review it and take appropriate action.' });
        setFormData({ name: '', city: '', message: '', phone: '', anonymous: false });
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to submit report' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 px-4 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent-600 to-accent-800 bg-clip-text text-transparent mb-4">
            Report Harassment
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Your report is completely anonymous. We take every report seriously and will take appropriate action.
          </p>
          <p className="text-gray-600">
            You can choose to remain anonymous or provide your contact information if you'd like us to follow up.
          </p>
        </div>

        <div className="bg-accent-50 border border-accent-200 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Your Privacy Matters</h2>
          <p className="text-gray-700">
            All reports are handled with the utmost confidentiality. Your identity will not be disclosed 
            without your explicit consent, except in cases involving minors or immediate danger.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl p-8 border border-gray-100 backdrop-blur-sm">
          {message && (
            <MessageAlert
              type={message.type}
              message={message.text}
              onClose={() => setMessage(null)}
            />
          )}

          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name (Optional - Leave blank to remain anonymous)
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="Your name (optional)"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                City <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="input-field"
                placeholder="City where the incident occurred"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Describe the Harassment <span className="text-red-500">*</span>
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="textarea-field"
                rows={6}
                placeholder="Please describe what happened, when and where it occurred, and any other relevant details..."
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-field"
                placeholder="Your phone number (optional)"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="anonymous"
                checked={formData.anonymous}
                onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                className="w-4 h-4 text-accent-600 border-gray-300 rounded focus:ring-accent-500"
              />
              <label htmlFor="anonymous" className="ml-2 text-sm text-gray-700">
                Submit as anonymous (your name will not be stored)
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting Report...' : 'Submit Anonymous Report'}
            </button>
          </div>
        </form>

        <div className="mt-8 bg-gray-50 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-2">What Happens Next?</h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Your report will be reviewed by our team</li>
            <li>• We will take appropriate action based on the situation</li>
            <li>• If you provided contact information, we may reach out for additional details</li>
            <li>• Your privacy and safety are our top priorities</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

