import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface MethodologyViewProps {
  totalModels: number;
  onNavigate: (path: string) => void;
  onOpenQuote: (models?: string[]) => void;
}

export const MethodologyView: React.FC<MethodologyViewProps> = ({
  totalModels,
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Directory
      </a>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
        Specification Verification Methodology
      </h1>
      <p className="mt-3 text-base text-slate-600 leading-relaxed">
        UPSSpec maintains a structured technical catalog of {totalModels} commercial and server-room Uninterruptible Power Supplies. Every record is cross-checked directly against manufacturer engineering datasheets and installation manuals.
      </p>

      <div className="mt-8 space-y-8 border-t border-slate-200 pt-8">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            01. UPS Topology Classification
          </h2>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h3 className="text-sm font-semibold text-slate-900">
                Online Double-Conversion
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Continuously rectifies incoming AC to DC and inverts back to clean, regulated pure sine wave AC. Transfer time to battery is 0 ms, isolating sensitive enterprise servers, SAN storage, and medical/lab loads from frequency drift and sags.
              </p>
            </div>
            <div className="border border-slate-200 rounded-lg p-5 bg-white">
              <h3 className="text-sm font-semibold text-slate-900">
                Line-Interactive (Pure Sine Wave)
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Uses an autotransformer for Automatic Voltage Regulation (AVR) to correct brownouts and overvoltages without switching to battery. Achieves 97–98.5% efficiency with typical transfer times of 2–6 ms, well within server PSU hold-up limits.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            02. Apparent Power (VA) vs. Real Power (Watts)
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Modern enterprise servers equipped with active Power Factor Correction (PFC) power supplies typically present a power factor near 0.95–0.99. UPSSpec records both VA and real Watt ratings explicitly so facility engineers never overload a unit by sizing on VA alone. Unity-PF models (1.0 PF, e.g. Eaton 5PX G2, APC Smart-UPS Ultra, CyberPower PR-Gen2) deliver equal VA and Watt capacity.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            03. Input Plugs, Branch Circuits & Output Receptacles
          </h2>
          <div className="mt-3 border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3 px-4">Plug / Inlet</th>
                  <th className="py-3 px-4">Circuit Rating</th>
                  <th className="py-3 px-4">Typical UPS Class</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">NEMA 5-15P</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">120V · 15A (1,440W max)</td>
                  <td className="py-2.5 px-4 text-slate-700">500VA – 1500VA Rack / Tower</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">NEMA 5-20P</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">120V · 20A (1,920W max)</td>
                  <td className="py-2.5 px-4 text-slate-700">2000VA – 2200VA Rack / Tower</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">NEMA L5-30P</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">120V · 30A Locking (2,880W max)</td>
                  <td className="py-2.5 px-4 text-slate-700">3000VA 120V Server Racks</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">NEMA L6-20P / L6-30P</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">208/240V · 20A–30A Locking</td>
                  <td className="py-2.5 px-4 text-slate-700">3000VA – 6000VA High-Voltage Core</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-mono font-medium text-slate-900">Hardwired (2P+G)</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">208/240V · 40A–60A Terminal</td>
                  <td className="py-2.5 px-4 text-slate-700">6kVA – 11kVA MDF / Row Racks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            04. Battery Chemistry: VRLA vs. Lithium-Ion
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Valve-Regulated Lead-Acid (VRLA) remains the cost-effective standard for climate-controlled server rooms (3–5 year service life at 25°C). Lithium-Ion (typically LiFePO4 or NMC with integrated BMS) reduces chassis weight by 30–50%, tolerates up to 40°C ambient edge closets without rapid degradation, and extends service intervals to 8–10 years.
          </p>
        </section>
      </div>

      <div className="mt-10 p-6 border border-slate-200 rounded-lg bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Need help sizing branch circuits or runtime?
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            Submit your rack wattage and target hold-up time for an engineering quote.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenQuote()}
          className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
        >
          Request Sizing Quote
        </button>
      </div>
    </div>
  );
};
