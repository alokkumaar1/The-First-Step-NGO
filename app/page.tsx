import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-blue-50 to-accent-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary-700 to-primary-900 bg-clip-text text-transparent">
              Fighting Poverty.<br />
            </span>
            <span className="bg-gradient-to-r from-accent-600 to-accent-800 bg-clip-text text-transparent">
              Ending Harassment.<br />
            </span>
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              Restoring Dignity.
            </span>
          </h1>
          <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            New Life Foundation is committed to providing support, resources, and hope to those in need. 
            Together, we can build a better tomorrow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/help" className="btn-primary">
              Get Help
            </Link>
            <Link href="/donate" className="btn-secondary">
              Donate
            </Link>
            <Link href="/volunteer" className="btn-outline">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We work tirelessly to support those facing poverty and provide safe spaces for harassment victims. 
              Every person deserves dignity, respect, and the opportunity to thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Poverty Support</h3>
              <p className="text-gray-700">
                We provide food assistance, shelter support, and resources to help families overcome poverty 
                and build sustainable futures.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Harassment Help</h3>
              <p className="text-gray-700">
                We offer confidential support, legal guidance, and safe reporting mechanisms for harassment victims. 
                Your safety and dignity matter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Together, We Can Make a Difference
          </h2>
          <p className="text-xl mb-8 text-primary-50">
            Whether you need help, want to volunteer, or can contribute financially, 
            every action counts in building a better community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/help" className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Get Help Now
            </Link>
            <Link href="/volunteer" className="bg-primary-800 hover:bg-primary-900 text-white font-semibold py-3 px-6 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Join Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

