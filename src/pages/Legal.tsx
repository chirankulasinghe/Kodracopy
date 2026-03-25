import SEO from '@/components/SEO';

export default function Legal() {
  return (
    <div className="pt-24 pb-20">
      <SEO 
        title="Legal & Privacy | KodraTek"
        description="Legal information, privacy policy, and terms of service for KodraTek."
        canonical="https://kodratek.com/legal"
      />
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Legal Information</h1>
        
        <div className="prose prose-slate max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Privacy Policy</h2>
            <p className="text-slate-600 mb-4">
              At KodraTek, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information.
            </p>
            <p className="text-slate-600 mb-4">
              We collect information you provide directly to us, such as when you fill out a contact form or request a quote. This may include your name, email address, phone number, and project details.
            </p>
            <p className="text-slate-600">
              We use this information solely to communicate with you regarding your inquiry and to provide our services. We do not sell or share your personal information with third parties for marketing purposes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Terms of Service</h2>
            <p className="text-slate-600 mb-4">
              By accessing and using the KodraTek website, you agree to comply with these terms of service.
            </p>
            <p className="text-slate-600">
              All content on this website, including text, graphics, logos, and images, is the property of KodraTek and is protected by intellectual property laws. You may not use, reproduce, or distribute our content without explicit permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Cookie Policy</h2>
            <p className="text-slate-600 mb-4">
              Our website uses cookies to enhance your browsing experience and analyze site traffic.
            </p>
            <p className="text-slate-600">
              Cookies are small text files stored on your device. We use essential cookies for site functionality and analytics cookies to understand how visitors interact with our site. You can control cookie preferences through your browser settings.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
