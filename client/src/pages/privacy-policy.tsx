export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg border p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you create an account, request quotes, or contact us for support. This may include your name, email address, phone number, and project details.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">How We Use Your Information</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>To provide and improve our services</li>
                <li>To connect you with relevant service professionals</li>
                <li>To communicate with you about your requests</li>
                <li>To send you marketing communications (with your consent)</li>
                <li>To ensure the security of our platform</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Information Sharing</h2>
              <p>We share your information with service professionals when you request quotes. We do not sell your personal information to third parties for marketing purposes.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Data Security</h2>
              <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Your Rights</h2>
              <p>You have the right to access, update, or delete your personal information. You can also opt out of marketing communications at any time.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at privacy@barkclone.com or through our contact form.</p>
            </section>

            <div className="border-t pt-6 mt-8">
              <p className="text-sm text-gray-600">Last updated: January 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}