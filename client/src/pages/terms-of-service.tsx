export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg border p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Agreement to Terms</h2>
              <p>By accessing and using our platform, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Use of Service</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>You must be at least 18 years old to use our service</li>
                <li>You are responsible for maintaining the confidentiality of your account</li>
                <li>You agree to provide accurate and complete information</li>
                <li>You will not use the service for any unlawful purpose</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Professional Services</h2>
              <p>We connect customers with independent service professionals. We do not employ these professionals and are not responsible for the quality of work provided. All agreements are between customers and professionals.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Payment and Fees</h2>
              <p>Professionals may pay fees for leads and premium features. Customers use our quote request service for free. All fees are clearly disclosed before any charges.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Liability Limitation</h2>
              <p>Our liability is limited to the maximum extent permitted by law. We are not liable for any indirect, incidental, or consequential damages.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Termination</h2>
              <p>We reserve the right to terminate or suspend accounts that violate these terms or engage in harmful behavior.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">Changes to Terms</h2>
              <p>We may update these terms from time to time. Continued use of the service constitutes acceptance of updated terms.</p>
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