import Link from 'next/link';

export default function Police() {
  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
          Police Involvement
        </h1>
        <p className="text-xl text-gray-700 text-center mb-12">
          Understanding how we work with law enforcement to protect and support victims
        </p>

        <div className="space-y-8">
          <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              At New Life Foundation, we understand that involving police can be a sensitive and sometimes 
              difficult decision for harassment victims. We are here to support you through the process, 
              but we respect your autonomy and choices.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Our role is to provide guidance, support, and assistance—never to force any particular course 
              of action. We believe that victims should have control over how they choose to address their situation.
            </p>
          </section>

          <section className="bg-primary-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Help with FIR Filing</h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-2">1. Guidance and Information</h3>
                <p>
                  We provide clear information about the FIR (First Information Report) process, what to expect, 
                  and your rights as a victim. Knowledge is power, and we ensure you understand your options.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2. Accompaniment Support</h3>
                <p>
                  If you choose to file an FIR, our team members can accompany you to the police station. 
                  Having support can make the process less intimidating and ensure your voice is heard.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">3. Documentation Assistance</h3>
                <p>
                  We help you prepare necessary documents and ensure all relevant information is properly 
                  documented for your case.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">When Police Involvement is Required</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              While we respect your choices, there are certain situations where we are legally and ethically 
              obligated to involve law enforcement:
            </p>
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Cases Involving Minors</h3>
                <p className="text-gray-700">
                  If the harassment involves a child or minor, we are required by law to report the incident 
                  to the appropriate authorities. The safety and protection of children is paramount.
                </p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Immediate Danger</h3>
                <p className="text-gray-700">
                  If there is an immediate threat to someone's life or safety, we will contact emergency 
                  services to ensure immediate protection. Your safety is our first priority.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-accent-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights and Choices</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-accent-600 mr-2 font-bold">•</span>
                <span>You have the right to choose whether to involve police (except in cases mentioned above)</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-600 mr-2 font-bold">•</span>
                <span>You can request support and accompaniment if you choose to file an FIR</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-600 mr-2 font-bold">•</span>
                <span>You can access our services without filing a police report</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-600 mr-2 font-bold">•</span>
                <span>You have the right to privacy and confidentiality</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent-600 mr-2 font-bold">•</span>
                <span>You can change your mind about police involvement at any time</span>
              </li>
            </ul>
          </section>

          <section className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help?</h2>
            <p className="text-gray-700 mb-6">
              If you have questions about police involvement or need support, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/report" className="btn-secondary">
                Report Harassment
              </Link>
              <Link href="/contact" className="btn-outline">
                Contact Us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}




