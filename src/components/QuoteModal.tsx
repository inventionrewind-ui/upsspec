import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { UPS_MODELS } from '../data/upsModels.ts';

interface QuoteModalProps {
  isOpen: boolean;
  initialModels: string[];
  onClose: () => void;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xgakqnvr';

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  initialModels,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(2);
  const [timeline, setTimeline] = useState('Immediate (Within 30 Days)');
  const [selectedModel, setSelectedModel] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setReferenceId(null);
      if (initialModels.length > 0) {
        setSelectedModel(initialModels.join(', '));
      } else {
        setSelectedModel('');
      }
    }
  }, [isOpen, initialModels]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !company.trim()) {
      setError('Please enter your full name, work email, and company name.');
      return;
    }

    setSubmitting(true);
    try {
      const modelsList = selectedModel
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const modelsSummary =
        modelsList.length > 0 ? modelsList.join(', ') : 'General Server-Room Sizing';
      const generatedRef = `RFQ-${Date.now().toString(36).toUpperCase()}`;

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `UPSSpec Quote Inquiry: ${company.trim()} — ${modelsSummary}`,
          referenceId: generatedRef,
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          phone: phone.trim() || 'Not provided',
          quantity: Number(quantity) || 1,
          timeline,
          models: modelsSummary,
          notes: notes.trim() || 'None provided',
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const formspreeError =
          data && Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors.map((errItem: { message?: string }) => errItem.message).filter(Boolean).join(', ')
            : null;
        throw new Error(formspreeError || 'Unable to submit quote inquiry. Please try again.');
      }

      setNotes('');
      setReferenceId(generatedRef);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network error submitting inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h2 id="quote-modal-title" className="text-lg font-semibold text-slate-900">
              Enterprise Quote & RFQ Inquiry
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Request volume pricing, lead times, and electrical compatibility review from authorized commercial distributors.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {referenceId ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Enterprise Quote Request Logged
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Reference ID:{' '}
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {referenceId}
                  </span>
                </p>
                <p className="text-sm text-slate-600 mt-2">
                  Our commercial power engineering desk has received your specification inquiry for{' '}
                  <span className="font-medium text-slate-900">{company}</span> and will respond to{' '}
                  <span className="font-medium text-slate-900">{email}</span> within 1 business day.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors cursor-pointer"
                  >
                    Return to Directory
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {error && (
              <div className="p-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-md">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="rfq-models" className="block text-xs font-medium text-slate-700 mb-1">
                UPS Model(s) / SKU
              </label>
              <input
                id="rfq-models"
                type="text"
                list="ups-sku-suggestions"
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                placeholder="e.g., SMT1500RM2UC, 9PX3000RT (or leave blank for sizing help)"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
              />
              <datalist id="ups-sku-suggestions">
                {UPS_MODELS.map((m) => (
                  <option key={m.id} value={`${m.modelName} (${m.sku})`} />
                ))}
              </datalist>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="rfq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jordan Rivera"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
              </div>

              <div>
                <label htmlFor="rfq-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Work Email *
                </label>
                <input
                  id="rfq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="j.rivera@company.com"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-company" className="block text-xs font-medium text-slate-700 mb-1">
                  Organization / Company *
                </label>
                <input
                  id="rfq-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Northstar Colocation Inc."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
              </div>

              <div>
                <label htmlFor="rfq-phone" className="block text-xs font-medium text-slate-700 mb-1">
                  Phone (Optional)
                </label>
                <input
                  id="rfq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="rfq-qty" className="block text-xs font-medium text-slate-700 mb-1">
                  Unit Quantity
                </label>
                <input
                  id="rfq-qty"
                  type="number"
                  min={1}
                  max={1000}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                />
              </div>

              <div>
                <label htmlFor="rfq-timeline" className="block text-xs font-medium text-slate-700 mb-1">
                  Deployment Timeline
                </label>
                <select
                  id="rfq-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
                >
                  <option value="Immediate (Within 30 Days)">Immediate (Within 30 Days)</option>
                  <option value="Q1 / 1-3 Months">1–3 Months</option>
                  <option value="3-6 Months">3–6 Months</option>
                  <option value="Budgetary / RFP Planning">Budgetary / RFP Planning</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rfq-notes" className="block text-xs font-medium text-slate-700 mb-1">
                Rack & Runtime Requirements (Optional)
              </label>
              <textarea
                id="rfq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specify target runtime (minutes), input receptacle availability (e.g. L6-30R), external battery pack needs, or network card requirements."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-sky-700"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 disabled:opacity-60 rounded-md transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting RFQ...' : 'Submit Quote Inquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
