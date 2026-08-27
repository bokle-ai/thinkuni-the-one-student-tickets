import Footer from "../shared/Footer";
import Header from "../shared/Header";

function TermsAndConditions() {
  return (
    <>
    <Header />
    <div className="p-8 bg-white text-gray-800 flex justify-center">
      <div className="w-4/5">
        <h2 className="text-3xl font-bold text-center mb-4">Terms and Conditions</h2>
        <p className="text-center text-gray-600 mb-6">Last Updated: April 13, 2025</p>

        <p>Welcome to THINKUNI ("we," "our," or "us"). By accessing or using our website, services, and platform (collectively, the "Services"), you agree to comply with and be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our Services.</p>

        <h3 className="font-semibold text-lg mt-4">1. Use of Our Services</h3>
        <ul className="list-disc list-inside">
          <li>THINKUNI is a platform offering student discounts on various products and services.</li>
          <li>You must be at least 18 years old or have parental/guardian consent to use our Services.</li>
          <li>You agree to provide accurate and up-to-date information when required.</li>
          <li>You must not use our Services for any unlawful or prohibited purpose.</li>
        </ul>

        <h3 className="font-semibold text-lg mt-4">2. Accounts and Security</h3>
        <ul className="list-disc list-inside">
          <li>You are responsible for maintaining the confidentiality of your THINKUNI account and password.</li>
          <li>You agree to notify us immediately of any unauthorized use of your account.</li>
          <li>We are not liable for any loss or damage arising from unauthorized account access.</li>
        </ul>

        <h3 className="font-semibold text-lg mt-4">3. Purchases, Payments, and Discounts</h3>
        <ul className="list-disc list-inside">
          <li>All payments are processed securely through third-party payment processors.</li>
          <li>Prices for products and services are set by vendors and may change without notice.</li>
          <li>Discounts are subject to eligibility verification, and THINKUNI reserves the right to revoke discounts if eligibility is not met.</li>
          <li>We do not offer refunds unless stated otherwise in our refund policy.</li>
        </ul>

        <h3 className="font-semibold text-lg mt-4">4. Vendors and Listings</h3>
        <ul className="list-disc list-inside">
          <li>Vendors are responsible for listing accurate product descriptions, pricing, and shipping details.</li>
          <li>THINKUNI is not liable for any discrepancies in vendor listings or order fulfillment.</li>
          <li>Vendors must comply with all applicable laws and regulations regarding their products and services.</li>
        </ul>

        <h3 className="font-semibold text-lg mt-4">5. User-Generated Content</h3>
        <p>You retain ownership of any content you submit but grant us a license to use, modify, and distribute it. You must not post content that is illegal, offensive, or violates third-party rights.</p>

        <h3 className="font-semibold text-lg mt-4">6. Intellectual Property</h3>
        <p>All website content, including text, graphics, logos, and trademarks, is owned or licensed by THINKUNI. You may not reproduce, distribute, or create derivative works without our permission.</p>

        <h3 className="font-semibold text-lg mt-4">7. Limitation of Liability</h3>
        <p>We do not guarantee uninterrupted or error-free Services. We are not liable for any indirect, incidental, or consequential damages arising from your use of our Services. THINKUNI is not responsible for any issues related to transactions between users and vendors.</p>

        <h3 className="font-semibold text-lg mt-4">8. Termination</h3>
        <p>We reserve the right to terminate or suspend your account at our discretion if you violate these Terms. You may stop using our Services at any time.</p>

        <h3 className="font-semibold text-lg mt-4">9. Changes to Terms</h3>
        <p>We may update these Terms from time to time and will notify users of significant changes. Continued use of our Services after changes indicates acceptance of the revised Terms.</p>

        <h3 className="font-semibold text-lg mt-4">10. Governing Law</h3>
        <p>These Terms are governed by the laws of [Your Country/State]. Any disputes will be resolved in the courts of [Your Country/State].</p>

        <h3 className="font-semibold text-lg mt-4">11. Contact Us</h3>
        <p>If you have any questions about these Terms, please contact us at [Your Contact Email].</p>


      </div>
    </div>
    <Footer />
    </>
  );
}

export default TermsAndConditions;
