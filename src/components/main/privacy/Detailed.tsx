const Detailed = () => {
  return (
    <div className="container mx-auto px-5 space-y-10 text-center my-20">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">
            Information We Collect
          </h3>
          <p className="text-muted-foreground text-sm">
            We collect personal information such as your name, email address,
            phone number, and payment details when you book tours or interact
            with our platform.
          </p>
        </div>
        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">
            How We Use Your Information
          </h3>
          <p className="text-muted-foreground text-sm">
            Your information is used to provide, maintain, and improve our
            services, process payments, communicate updates, and ensure a safe
            and secure experience.
          </p>
        </div>

        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">
            Sharing and Disclosure
          </h3>
          <p className="text-muted-foreground text-sm">
            We do not sell your personal information. We may share data with
            trusted service providers for booking, payment, and customer support
            purposes.
          </p>
        </div>

        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">Cookies & Tracking</h3>
          <p className="text-muted-foreground text-sm">
            We use cookies and similar technologies to enhance user experience,
            analyze trends, and improve our platform. You can manage your cookie
            preferences in your browser settings.
          </p>
        </div>

        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">Your Rights</h3>
          <p className="text-muted-foreground text-sm">
            You can access, correct, or request deletion of your personal data.
            For assistance, contact our support team anytime.
          </p>
        </div>

        <div className="border p-5 rounded-md">
          <h3 className="text-2xl font-semibold mb-3">Contact Us</h3>
          <p className="text-muted-foreground text-sm">
            For any questions or concerns regarding your privacy, please email
            us at <span className="font-medium">support@yourwebsite.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Detailed;
