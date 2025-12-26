import Link from 'next/link';

export default function Work() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Our Work
        </h1>
        <p className="text-xl text-gray-700 text-center mb-12 max-w-3xl mx-auto">
          We focus on two critical areas that impact the lives of thousands: Poverty Support and Harassment Help.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Poverty Support */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-white">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">Poverty Support</h2>
            </div>
            <div className="p-8">
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Our poverty support programs address the immediate and long-term needs of families and individuals 
                struggling with economic hardship. We believe that no one should go hungry or be without shelter.
              </p>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">What We Provide:</h3>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span><strong>Food Assistance:</strong> Regular food distribution and emergency meal support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span><strong>Shelter Support:</strong> Temporary housing assistance and shelter referrals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span><strong>Resource Connection:</strong> Linking individuals with government programs and community resources</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">✓</span>
                  <span><strong>Emergency Aid:</strong> Rapid response for urgent situations</span>
                </li>
              </ul>

              <Link href="/help" className="btn-primary inline-block">
                Request Help
              </Link>
            </div>
          </div>

          {/* Harassment Support */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-accent-500 to-accent-600 p-8 text-white">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">Harassment Support</h2>
            </div>
            <div className="p-8">
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                We provide confidential, compassionate support for harassment victims. Your safety and dignity are our 
                top priorities. We offer multiple pathways to get help, report incidents, and access resources.
              </p>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">What We Provide:</h3>
              <ul className="space-y-3 text-gray-700 mb-6">
                <li className="flex items-start">
                  <span className="text-accent-600 mr-2">✓</span>
                  <span><strong>Confidential Support:</strong> Safe spaces to share your experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent-600 mr-2">✓</span>
                  <span><strong>Anonymous Reporting:</strong> Report harassment without revealing your identity</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent-600 mr-2">✓</span>
                  <span><strong>Legal Guidance:</strong> Information about your rights and options</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent-600 mr-2">✓</span>
                  <span><strong>Police Assistance:</strong> Support in filing FIRs and navigating the legal system</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/report" className="btn-secondary inline-block text-center">
                  Report Harassment
                </Link>
                <Link href="/police" className="btn-outline inline-block text-center">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="bg-primary-50 rounded-xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto leading-relaxed">
            Every day, we work to make a tangible difference in people's lives. From providing meals to families 
            in need, to supporting harassment victims through their recovery, our work is driven by the belief that 
            every person matters. Your support helps us reach more people and create lasting change.
          </p>
        </div>
      </div>
    </div>
  );
}




