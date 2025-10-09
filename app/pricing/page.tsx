export default function PricingPage() {
  const stripePaymentLink = process.env.NEXT_PUBLIC_PAYMENT_LINK || '#';
  return (
    <section className="grid md:grid-cols-2 gap-6">
      <div className="card p-6">
        <h2 className="text-2xl font-bold">Mindful Champion</h2>
        <p className="mt-2 text-neutral-600">Monthly subscription with full access to Daily Focus Coach.</p>
        <div className="mt-6"><div className="text-4xl font-extrabold">$7<span className="text-xl font-medium">/mo</span></div></div>
        <a href={stripePaymentLink} className="mt-6 inline-block px-4 py-2 rounded-xl bg-black text-white">Subscribe</a>
        <p className="mt-3 text-xs text-neutral-500">After checkout you’ll be redirected to a success page where we share your access code.</p>
      </div>
      <div className="card p-6">
        <h3 className="font-semibold text-lg">What’s included</h3>
        <ul className="mt-3 space-y-2 text-sm text-neutral-700 list-disc pl-5">
          <li>Unlimited daily plans</li>
          <li>Task breaker + step-by-step guidance</li>
          <li>Short focus block scheduling</li>
          <li>Smart check-ins to regain momentum</li>
          <li>Priority email support</li>
        </ul>
      </div>
    </section>
  );
}
