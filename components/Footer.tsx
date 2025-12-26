import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">New Life Foundation</h3>
            <p className="text-gray-400">
              Fighting Poverty. Ending Harassment. Restoring Dignity.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/work" className="hover:text-white transition-colors">Our Work</Link></li>
              <li><Link href="/help" className="hover:text-white transition-colors">Get Help</Link></li>
              <li><Link href="/volunteer" className="hover:text-white transition-colors">Volunteer</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/report" className="hover:text-white transition-colors">Report Harassment</Link></li>
              <li><Link href="/police" className="hover:text-white transition-colors">Police Involvement</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/donate" className="hover:text-white transition-colors">Donate</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">
              Email us for support and inquiries.
            </p>
            <Link href="/contact" className="mt-4 inline-block btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} New Life Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}




