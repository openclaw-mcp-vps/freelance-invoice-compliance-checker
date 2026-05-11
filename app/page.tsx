export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16 flex flex-col gap-16">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-widest text-[#58a6ff] font-semibold">Invoice Compliance Checker</span>
        <h1 className="text-4xl font-bold text-white leading-tight">
          Ensure Invoices Meet<br />International Tax Requirements
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
          Validate invoice format, required fields, and tax calculations for 30+ countries.
          Get a detailed compliance report with actionable fixes in seconds.
        </p>
        <ul className="flex flex-col sm:flex-row gap-3 justify-center text-sm text-[#c9d1d9]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Country-specific tax rules</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Required field validation</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Instant compliance reports</li>
        </ul>
        <div>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $7/mo
          </a>
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-white">Simple Pricing</h2>
        <div className="w-full max-w-sm border border-[#30363d] rounded-xl p-8 flex flex-col gap-5 bg-[#161b22]">
          <div className="flex flex-col gap-1">
            <span className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest">Pro</span>
            <div className="flex items-end gap-1">
              <span className="text-4xl font-bold text-white">$7</span>
              <span className="text-[#8b949e] mb-1">/month</span>
            </div>
            <p className="text-[#8b949e] text-sm">Everything you need to stay compliant globally.</p>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited invoice checks</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> 30+ country rule sets</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> PDF &amp; JSON invoice support</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Detailed compliance reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Actionable fix suggestions</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">Which countries are supported?</h3>
            <p className="text-[#8b949e] text-sm">We support 30+ countries including the US, UK, EU member states, Canada, Australia, and more. New rule sets are added regularly.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">What invoice formats can I check?</h3>
            <p className="text-[#8b949e] text-sm">You can upload PDF invoices or paste JSON invoice data. Our parser extracts all relevant fields automatically for validation.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-5 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-1">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel your subscription at any time with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

    </main>
  );
}
