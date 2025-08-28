import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/about" className="hover:text-white">About</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link href="/press" className="hover:text-white">Press</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            </ul>
          </div>

          {/* For Customers */}
          <div>
            <h3 className="font-semibold text-lg mb-4">For Customers</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/how-it-works" className="hover:text-white">How it works</Link></li>
              <li><Link href="/help" className="hover:text-white">Help</Link></li>
              <li><Link href="/safety" className="hover:text-white">Safety</Link></li>
              <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
            </ul>
          </div>

          {/* For Professionals */}
          <div>
            <h3 className="font-semibold text-lg mb-4">For Professionals</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/join-as-professional" className="hover:text-white">Join as a professional</Link></li>
              <li><Link href="/professional-help" className="hover:text-white">Help</Link></li>
              <li><Link href="/professional-resources" className="hover:text-white">Resources</Link></li>
              <li><Link href="/professional-app" className="hover:text-white">Mobile app</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
              <li><Link href="/cookies" className="hover:text-white">Cookies</Link></li>
              <li><Link href="/accessibility" className="hover:text-white">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="font-bold text-lg">Bark</span>
          </div>
          
          <div className="text-gray-400 text-sm">
            © 2025 Bark. All rights reserved.
          </div>
          
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}