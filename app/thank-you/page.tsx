export default function ThankYou() {
  return (
    <div className="card p-6 text-center">
      <h1 className="text-2xl font-bold">You’re in 🎉</h1>
      <p className="mt-2 text-neutral-600">Thanks for subscribing. Your access code will be shown on the success page.</p>
      <p className="mt-4 text-neutral-600">Go to the <a className="underline" href="/app">App</a> and paste your code to unlock full access.</p>
    </div>
  );
}
