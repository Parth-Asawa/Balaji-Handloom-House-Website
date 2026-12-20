import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen linen-pattern py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-[#E6DDD0] p-8 sm:p-10 space-y-6 text-gray-700">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#8B1E24] hover:underline"
        >
          <ArrowLeft size={16} /> Back to {STORE_INFO.name}
        </Link>

        <div className="border-b border-[#EFE8DC] pb-4">
          <h1 className="font-serif-royal text-3xl font-bold text-[#8B1E24]">{STORE_INFO.name}</h1>
          <p className="text-sm text-gray-500 mt-1">Privacy Policy</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">1. Information We Collect</h2>
          <p className="text-sm leading-relaxed">
            When you shop at {STORE_INFO.name}, we may collect your name and mobile phone number solely to generate
            your purchase invoice, maintain billing records, and send your digital bill via WhatsApp.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">2. How We Use Your Information</h2>
          <p className="text-sm leading-relaxed">
            Your mobile number and name are used exclusively for transactional receipts, customer support, and order
            inquiries. We do not sell, rent, or share your personal information with third parties.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-900">3. Contact Us</h2>
          <p className="text-sm leading-relaxed">
            {STORE_INFO.name}
            <br />
            {STORE_INFO.address}
            <br />
            Phone: +91 {STORE_INFO.phone} | WhatsApp: {STORE_INFO.whatsappDisplay}
          </p>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
