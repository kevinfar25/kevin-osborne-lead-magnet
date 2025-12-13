'use client';

import { useState } from 'react';

interface LeadCaptureFormProps {
  onSubmit: (data: { email: string; websiteUrl: string }) => void;
  isLoading?: boolean;
}

export function LeadCaptureForm({ onSubmit, isLoading }: LeadCaptureFormProps) {
  const [email, setEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [errors, setErrors] = useState<{ email?: string; websiteUrl?: string }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateUrl = (url: string): boolean => {
    if (!url.trim()) return false;

    try {
      // Add protocol if missing
      let urlToValidate = url.trim();
      if (!urlToValidate.startsWith('http://') && !urlToValidate.startsWith('https://')) {
        urlToValidate = 'https://' + urlToValidate;
      }

      const urlObj = new URL(urlToValidate);
      return urlObj.hostname.includes('.');
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { email?: string; websiteUrl?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!websiteUrl.trim()) {
      newErrors.websiteUrl = 'Website URL is required';
    } else if (!validateUrl(websiteUrl)) {
      newErrors.websiteUrl = 'Please enter a valid website URL';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Normalize URL before submitting
    let normalizedUrl = websiteUrl.trim();
    if (!normalizedUrl.startsWith('http://') && !normalizedUrl.startsWith('https://')) {
      normalizedUrl = 'https://' + normalizedUrl;
    }

    setErrors({});
    onSubmit({ email, websiteUrl: normalizedUrl });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="glass-card rounded-2xl p-8 md:p-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
            Get Your Personalized Report
          </h2>
          <p className="text-[var(--text-secondary)]">
            Enter your details to receive your custom marketing tech stack recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
            >
              Email Address <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              className={`input-field w-full px-4 py-3.5 rounded-xl ${
                errors.email ? 'border-red-500/50 bg-red-500/5' : ''
              }`}
              placeholder="you@example.com"
              disabled={isLoading}
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="websiteUrl"
              className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
            >
              Website URL <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              type="text"
              id="websiteUrl"
              value={websiteUrl}
              onChange={(e) => {
                setWebsiteUrl(e.target.value);
                if (errors.websiteUrl) setErrors({ ...errors, websiteUrl: undefined });
              }}
              className={`input-field w-full px-4 py-3.5 rounded-xl ${
                errors.websiteUrl ? 'border-red-500/50 bg-red-500/5' : ''
              }`}
              placeholder="www.yourwebsite.com"
              disabled={isLoading}
            />
            {errors.websiteUrl && (
              <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.websiteUrl}
              </p>
            )}
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              We&apos;ll analyze your website to provide more accurate recommendations
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-accent w-full py-4 rounded-xl text-base mt-2"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-[var(--bg-primary)] border-t-transparent animate-spin" />
                Processing...
              </span>
            ) : (
              'Get My Free Report'
            )}
          </button>

          <p className="text-xs text-center text-[var(--text-muted)]">
            Your information is safe and will never be shared
          </p>
        </form>
      </div>
    </div>
  );
}
