import {FormEvent, useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '../data/realEstateData';

interface ContactSectionProps {
  preselectedInterest: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  propertyInterest: string;
}

const PROPERTY_INTEREST_OPTIONS = [
  'KRD Enclave (Jasidih, 2 BHK)',
  'Tejaswani Height (Chhattisi, 3 BHK)',
  'Bhagwati Shree (Darsaniya Mode, 3 BHK)',
  'Residential Flats & Apartments',
  'Independent Houses & Villas',
  'Residential Plots & Land',
  'Commercial Properties',
  'Sell / List My Property',
  'General Real Estate Consultation',
];

export function ContactSection({preselectedInterest}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyInterest, setPropertyInterest] = useState(
    PROPERTY_INTEREST_OPTIONS[0]
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (!preselectedInterest) return;
    const match = PROPERTY_INTEREST_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedInterest.toLowerCase())
    );
    if (match) {
      setPropertyInterest(match);
    } else {
      setPropertyInterest('General Real Estate Consultation');
      setMessage((prev) =>
        prev.trim()
          ? prev
          : `I would like more details regarding ${preselectedInterest}.`
      );
    }
    setReceipt(null);
    setErrorMessage(null);
  }, [preselectedInterest]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setReceipt(null);

    const trimmedName = name.trim();
    const digitsOnlyPhone = phone.replace(/[^\d]/g, '');
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 15) {
      setErrorMessage('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setErrorMessage('Please include a short message describing your property requirement.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: trimmedName,
          phone: phone.trim(),
          email: trimmedEmail,
          propertyInterest,
          message: trimmedMessage,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        if (response.status === 404 || response.status === 405) {
          setErrorMessage(
            'Direct form storage is unavailable on static hosting. Please use the Chat on WhatsApp button or call +91 92631 49148 so our team receives your enquiry immediately.'
          );
          return;
        }
        setErrorMessage(
          data?.error ||
            'Could not submit your enquiry. Please call or message us directly on WhatsApp.'
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        propertyInterest: data.propertyInterest,
      });
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMessage(
        'Network error while sending your enquiry. Please try again or reach us via WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hello Dream Home Estates, I have an enquiry regarding ${propertyInterest}.`
  );

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Office & WhatsApp Information */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1B4D3E] mb-2">Contact Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
              Speak with our Deoghar property desk
            </h2>
            <p className="mt-4 text-base text-[#525866] leading-relaxed">
              Schedule a site visit, request floor-plan and pricing information, or discuss listing
              your property for sale in Deoghar and Jasidih.
            </p>

            <div className="mt-8 space-y-6 bg-white border border-[#E4E2DC] rounded-lg p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#181A1F]">Office Address</h3>
                  <p className="mt-1 text-sm text-[#525866] leading-relaxed">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E2DC] flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#181A1F]">Phone Number</h3>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block text-sm font-semibold text-[#1B4D3E] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E4E2DC]">
                <h3 className="text-sm font-semibold text-[#181A1F] mb-2">
                  Instant WhatsApp Enquiry
                </h3>
                <p className="text-xs text-[#525866] mb-4">
                  Message our team directly on WhatsApp for quick availability updates and site
                  visit timings.
                </p>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Backend Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E4E2DC] rounded-lg p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-[#181A1F]">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#525866]">
                Complete the form below to register your enquiry with our office.
              </p>

              {errorMessage && (
                <div
                  role="alert"
                  className="mt-5 p-4 bg-red-50 border border-red-200 rounded-md flex items-start gap-3 text-sm text-red-800"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {receipt && (
                <div
                  role="status"
                  className="mt-5 p-4 bg-emerald-50 border border-emerald-200 rounded-md flex items-start gap-3 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">
                      Enquiry recorded ({receipt.referenceId})
                    </p>
                    <p className="mt-1 text-emerald-800">
                      Your request regarding <span className="font-medium">{receipt.propertyInterest}</span>{' '}
                      has been saved at{' '}
                      <span className="tabular-nums">
                        {new Date(receipt.submittedAt).toLocaleString()}
                      </span>
                      . For urgent site visits, call {BUSINESS_INFO.phoneDisplay}.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#181A1F] mb-1.5"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md placeholder:text-[#7A808E] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#181A1F] mb-1.5"
                  >
                    Phone / WhatsApp Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md placeholder:text-[#7A808E] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#181A1F] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md placeholder:text-[#7A808E] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-sm font-medium text-[#181A1F] mb-1.5"
                  >
                    Property Interest <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="contact-interest"
                    value={propertyInterest}
                    onChange={(e) => setPropertyInterest(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                  >
                    {PROPERTY_INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#181A1F] mb-1.5"
                >
                  Message <span className="text-red-700">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred locality, configuration (2 BHK / 3 BHK / Plot / Commercial), or site visit schedule..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md placeholder:text-[#7A808E] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#525866]">
                  Fields marked with <span className="text-red-700">*</span> are required.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#181A1F] hover:bg-[#2C303A] disabled:opacity-60 rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#181A1F]"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
