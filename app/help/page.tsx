'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MessageAlert from '@/components/MessageAlert';

export default function Help() {
  const router = useRouter();
  const [formType, setFormType] = useState<'poverty' | 'harassment'>('poverty');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    city: '',
    problem: '',
    phone: '',
    emergency: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: formType,
          ...formData,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Your request has been submitted. We will contact you soon.' });
        setFormData({ name: '', city: '', problem: '', phone: '', emergency: false });
      } else {
        setMessage({ type: 'error', text: data.error || 'Failed to submit request' });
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
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent mb-4">
            Get Help
          </h1>
          <p className="text-xl text-gray-700">
            We're here to support you. Choose the type of help you need and fill out the form below.
          </p>
        </div>

        {/* Form Type Selector */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <button
            onClick={() => setFormType('poverty')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              formType === 'poverty'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Poverty Support
          </button>
          <button
            onClick={() => setFormType('harassment')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              formType === 'harassment'
                ? 'bg-accent-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Harassment Help
          </button>
        </div>

        {/* Form */}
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
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                City <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="input-field"
                placeholder="Your city"
                required
              />
            </div>

            <div>
              <label htmlFor="problem" className="block text-sm font-medium text-gray-700 mb-2">
                Describe Your Situation <span className="text-red-500">*</span>
              </label>
              <textarea
                id="problem"
                value={formData.problem}
                onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                className="textarea-field"
                rows={5}
                placeholder="Please describe your situation and what kind of help you need..."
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
                placeholder="Your phone number"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="emergency"
                checked={formData.emergency}
                onChange={(e) => setFormData({ ...formData, emergency: e.target.checked })}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <label htmlFor="emergency" className="ml-2 text-sm text-gray-700">
                This is an emergency situation
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>

        <div className="mt-8 bg-primary-50 p-6 rounded-xl">
          <p className="text-gray-700 text-center">
            <strong>Need immediate help?</strong> If this is an emergency, please check the emergency box above 
            and we will prioritize your request. For urgent situations, you can also contact local emergency services.
          </p>
        </div>
      </div>
    </div>
  );
}

