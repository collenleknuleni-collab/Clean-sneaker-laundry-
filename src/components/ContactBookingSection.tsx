import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone, Trash2 } from 'lucide-react';
import {
  BUSINESS_CONTACT_INFO,
  type AddOnId,
  type OtherItemId,
  type PackageId,
  type RestorationId,
} from '../data/sneakerCareData';
import {
  buildEnquirySummaryText,
  calculateEstimatedTotal,
  formatRand,
  validateBookingSubmission,
  type BookingFormErrors,
  type EnquiryType,
  type SelectedQuoteItem,
} from '../utils/booking';
import { ScrollReveal } from './ScrollReveal';

interface ContactBookingSectionProps {
  selectedItems: SelectedQuoteItem[];
  enquiryType: EnquiryType;
  prefilledNotes: string;
  onEnquiryTypeChange: (type: EnquiryType) => void;
  onRemoveItem: (item: SelectedQuoteItem) => void;
  onClearAllItems: () => void;
  onResetPackage: (id: PackageId | '') => void;
  onResetRestorations: (ids: RestorationId[]) => void;
  onResetAddOns: (ids: AddOnId[]) => void;
  onResetOtherItems: (ids: OtherItemId[]) => void;
}

export function ContactBookingSection({
  selectedItems,
  enquiryType,
  prefilledNotes,
  onEnquiryTypeChange,
  onRemoveItem,
  onClearAllItems,
}: ContactBookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [sneakerDetails, setSneakerDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveNotes = notes || prefilledNotes;
  const estimatedTotal = calculateEstimatedTotal(selectedItems);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingSubmission(
      {
        enquiryType,
        customerName,
        contactNumber,
        sneakerDetails,
        notes: effectiveNotes,
      },
      selectedItems
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const summaryText = buildEnquirySummaryText(
      {
        enquiryType,
        customerName,
        contactNumber,
        sneakerDetails,
        notes: effectiveNotes,
      },
      selectedItems
    );
    setSubmittedSummary(summaryText);
  };

  const handleCopy = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNewEnquiry = () => {
    setSubmittedSummary(null);
    setCustomerName('');
    setContactNumber('');
    setSneakerDetails('');
    setNotes('');
    setErrors({});
    setCopied(false);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-white/10 bg-[#070A12] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B1A] uppercase">
              Contact &amp; Bookings
            </p>
            <h2
              className="mt-3 font-display font-extrabold tracking-tight text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.15 }}
            >
              Review Your Selected Services &amp; Book an Enquiry
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Select cleaning packages, restoration treatments, add-ons, or other items above
              to build your guide quote, or request a restoration inspection.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Selected Services Quote Summary + Provisional Contact */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#FF6B1A]/40 bg-[#101729] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B1A] uppercase">
                    Selected Services
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    Your Guide Quote
                  </h3>
                </div>
                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearAllItems}
                    className="text-xs font-semibold text-slate-300 underline underline-offset-4 hover:text-[#FF853D]"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {selectedItems.length === 0 ? (
                <div className="py-6 text-sm leading-relaxed text-slate-300">
                  No services selected yet. Choose any cleaning package, restoration service,
                  add-on, or other item from the price list above—or switch to{' '}
                  <strong className="font-semibold text-white">
                    Restoration Inspection
                  </strong>{' '}
                  to ask for an assessment.
                </div>
              ) : (
                <ul className="divide-y divide-white/10 py-2">
                  {selectedItems.map((item) => (
                    <li
                      key={`${item.category}-${item.id}`}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-slate-400">{item.category}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-display font-bold text-[#FF6B1A] tabular-nums">
                          {formatRand(item.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/10 text-slate-400 transition-colors hover:border-[#FF6B1A] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-t border-white/10 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-bold tracking-wider text-slate-300 uppercase">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#FF6B1A] tabular-nums">
                    {formatRand(estimatedTotal)}
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold leading-relaxed text-amber-300">
                  Prices may vary based on shoe condition. All items quoted after inspection.
                </p>
              </div>
            </div>

            {/* Owner Contact Details */}
            <div className="rounded-sm border border-white/10 bg-[#0B101C] p-6 space-y-4">
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider">
                {BUSINESS_CONTACT_INFO.businessName}
              </h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                  <a
                    href={BUSINESS_CONTACT_INFO.phoneHref}
                    className="font-medium text-white transition-colors hover:text-[#FF853D] tabular-nums"
                  >
                    {BUSINESS_CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                  <a
                    href={BUSINESS_CONTACT_INFO.emailHref}
                    className="break-all font-medium text-white transition-colors hover:text-[#FF853D]"
                  >
                    {BUSINESS_CONTACT_INFO.emailDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                  <span>{BUSINESS_CONTACT_INFO.locationDisplay}</span>
                </div>
              </div>
              <p className="border-t border-white/10 pt-3 text-xs text-slate-400">
                {BUSINESS_CONTACT_INFO.socialStatus}
              </p>
            </div>
          </div>

          {/* Right Column: Enquiry / Inspection Form */}
          <div className="rounded-sm border border-white/10 bg-[#101729] p-6 sm:p-8 lg:col-span-7">
            {submittedSummary ? (
              <div className="space-y-5" role="status" aria-live="polite">
                <div className="border-b border-white/10 pb-4">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#FF6B1A] uppercase">
                    Enquiry Prepared · Pending Inspection
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                    Thank You, {customerName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Your {enquiryType === 'restoration-inspection' ? 'restoration inspection request' : 'cleaning enquiry'} is ready.
                    Prices may vary based on shoe condition. All items quoted after inspection.
                  </p>
                </div>

                <pre className="overflow-x-auto whitespace-pre-wrap rounded-sm bg-[#070A12] p-4 font-sans text-xs leading-relaxed text-slate-200">
                  {submittedSummary}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${BUSINESS_CONTACT_INFO.whatsappDigits}?text=${encodeURIComponent(submittedSummary)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#FF6B1A] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:bg-[#FF853D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase hover:border-[#FF6B1A]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNewEnquiry}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-slate-300 uppercase hover:border-[#FF6B1A] hover:text-white"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Enquiry Type Segmented Switch */}
                <div>
                  <span className="block text-xs font-bold tracking-wider text-slate-200 uppercase">
                    Enquiry Type
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 rounded-sm bg-[#070A12] p-1.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onEnquiryTypeChange('cleaning-enquiry')}
                      className={`min-h-[42px] rounded-sm px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        enquiryType === 'cleaning-enquiry'
                          ? 'bg-[#FF6B1A] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Submit Cleaning Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquiryTypeChange('restoration-inspection')}
                      className={`min-h-[42px] rounded-sm px-4 py-2 text-xs font-bold tracking-wider uppercase transition-colors ${
                        enquiryType === 'restoration-inspection'
                          ? 'bg-[#FF6B1A] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Request Restoration Inspection
                    </button>
                  </div>
                </div>

                {errors.selection && (
                  <p role="alert" className="rounded-sm border border-amber-400/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                    {errors.selection}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-customer-name"
                      className="block text-xs font-bold tracking-wider text-slate-200 uppercase"
                    >
                      Customer Name <span className="text-[#FF6B1A]">*</span>
                    </label>
                    <input
                      id="enquiry-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.customerName)}
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-white/15 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6B1A] focus:outline-none"
                    />
                    {errors.customerName && (
                      <p role="alert" className="mt-1.5 text-xs text-amber-300">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact-number"
                      className="block text-xs font-bold tracking-wider text-slate-200 uppercase"
                    >
                      WhatsApp / Phone Number <span className="text-[#FF6B1A]">*</span>
                    </label>
                    <input
                      id="enquiry-contact-number"
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="e.g. 082 000 0000"
                      aria-invalid={Boolean(errors.contactNumber)}
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-white/15 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6B1A] focus:outline-none"
                    />
                    {errors.contactNumber && (
                      <p role="alert" className="mt-1.5 text-xs text-amber-300">
                        {errors.contactNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-sneaker-details"
                    className="block text-xs font-bold tracking-wider text-slate-200 uppercase"
                  >
                    Sneakers or Item Details <span className="text-[#FF6B1A]">*</span>
                  </label>
                  <input
                    id="enquiry-sneaker-details"
                    type="text"
                    value={sneakerDetails}
                    onChange={(e) => setSneakerDetails(e.target.value)}
                    placeholder="e.g. Air Force 1 White, suede runners, black cap"
                    aria-invalid={Boolean(errors.sneakerDetails)}
                    className="mt-2 min-h-[44px] w-full rounded-sm border border-white/15 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6B1A] focus:outline-none"
                  />
                  {errors.sneakerDetails && (
                    <p role="alert" className="mt-1.5 text-xs text-amber-300">
                      {errors.sneakerDetails}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-bold tracking-wider text-slate-200 uppercase"
                  >
                    Condition Notes / Instructions
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={effectiveNotes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Describe stains, sole yellowing, glue separation, or Clean Club membership enquiry..."
                    className="mt-2 w-full rounded-sm border border-white/15 bg-[#070A12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FF6B1A] focus:outline-none"
                  />
                </div>

                <div className="border-t border-white/10 pt-5">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#FF6B1A] px-6 py-3 text-xs font-bold tracking-[0.08em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                  >
                    {enquiryType === 'restoration-inspection'
                      ? 'Request Restoration Inspection'
                      : 'Submit Cleaning Enquiry'}
                  </button>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    Prices may vary based on shoe condition. All items quoted after
                    inspection.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
