import { createFileRoute, Link } from "@tanstack/react-router";
import { submitRequest } from "~/server-actions";
import { useState } from "react";

export const Route = createFileRoute("/request")({
  component: RequestPage,
});

function RequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [requestId, setRequestId] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    form.forEach((value, key) => { data[key] = value as string; });

    try {
      const result = await submitRequest({ data });
      setRequestId(result.id);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-dvh flex-col">
        <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">S</div>
              <span className="text-lg font-bold tracking-tight">SiteMind AI</span>
            </div>
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              Back to Home
            </Link>
          </div>
        </nav>

        <div className="flex flex-1 items-center justify-center px-6">
          <div className="mx-auto max-w-lg text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Your request is in!</h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              We've received your website request. Our AI is ready to build your custom site.
              We'll be in touch at the email you provided within 24 hours.
            </p>
            <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
              <p className="text-sm text-gray-500">Request ID</p>
              <p className="mt-1 font-mono text-sm font-medium">{requestId}</p>
            </div>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/" className="rounded-full bg-brand-600 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-900">
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">S</div>
            <span className="text-lg font-bold tracking-tight">SiteMind AI</span>
          </div>
          <Link to="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Get Your Custom Website</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Fill in the details below and we'll build a professional site for your business.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 space-y-10">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
              {error}
            </div>
          )}

          {/* Business Info */}
          <fieldset>
            <legend className="text-lg font-semibold">Business Information</legend>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Business Name *
                </label>
                <input
                  id="businessName"
                  name="businessName"
                  required
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                >
                  <option value="">Select industry</option>
                  <option value="restaurant">Restaurant / Food</option>
                  <option value="retail">Retail / E-commerce</option>
                  <option value="professional">Professional Services</option>
                  <option value="health">Health & Wellness</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="tech">Technology</option>
                  <option value="creative">Creative / Arts</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Contact Info */}
          <fieldset>
            <legend className="text-lg font-semibold">Contact Information</legend>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contactName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Your Name
                </label>
                <input
                  id="contactName"
                  name="contactName"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="jane@acme.com"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          </fieldset>

          {/* Brand Style */}
          <fieldset>
            <legend className="text-lg font-semibold">Brand & Style Preferences</legend>
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="brandColors" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Brand Colors
                </label>
                <input
                  id="brandColors"
                  name="brandColors"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="e.g. #2563EB (blue) and #F59E0B (amber)"
                />
                <p className="mt-1.5 text-xs text-gray-400">Hex codes or color names you use in your brand</p>
              </div>
              <div>
                <label htmlFor="brandDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Brand Description
                </label>
                <textarea
                  id="brandDescription"
                  name="brandDescription"
                  rows={3}
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="Tell us about your brand's personality — modern, traditional, playful, professional, etc."
                />
              </div>
              <div>
                <label htmlFor="logoUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Logo URL
                </label>
                <input
                  id="logoUrl"
                  name="logoUrl"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="https://example.com/logo.png"
                />
                <p className="mt-1.5 text-xs text-gray-400">A link to your logo image (optional)</p>
              </div>
              <div>
                <label htmlFor="referenceUrls" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Reference Websites
                </label>
                <textarea
                  id="referenceUrls"
                  name="referenceUrls"
                  rows={2}
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="URLs of websites you like (one per line)"
                />
                <p className="mt-1.5 text-xs text-gray-400">Links to sites whose style you admire</p>
              </div>
            </div>
          </fieldset>

          {/* Pages & Plan */}
          <fieldset>
            <legend className="text-lg font-semibold">Pages & Plan</legend>
            <div className="mt-6 space-y-6">
              <div>
                <label htmlFor="pages" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Pages Needed
                </label>
                <select
                  id="pages"
                  name="pages"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                >
                  <option value="1">1 page (Home page only)</option>
                  <option value="3">3 pages (Home, About, Contact)</option>
                  <option value="5">5 pages</option>
                  <option value="more">More than 5 pages</option>
                </select>
              </div>
              <div>
                <label htmlFor="plan" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Plan
                </label>
                <select
                  id="plan"
                  name="plan"
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                >
                  <option value="standard">Standard ($199) — 1 page</option>
                  <option value="business">Business ($399) — Up to 5 pages</option>
                  <option value="plus">Plus Maintenance ($39/mo) — Everything + ongoing care</option>
                </select>
              </div>
              <div>
                <label htmlFor="additionalNotes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Additional Notes
                </label>
                <textarea
                  id="additionalNotes"
                  name="additionalNotes"
                  rows={3}
                  className="mt-1.5 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm shadow-sm transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-950 dark:focus:border-brand-400"
                  placeholder="Anything else we should know about your project?"
                />
              </div>
            </div>
          </fieldset>

          <div className="flex flex-col items-center gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-brand-600 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit My Website Request"}
            </button>
            <p className="text-xs text-gray-400">
              By submitting, you agree to our terms. We'll never share your information.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}