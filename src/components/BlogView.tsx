import React from 'react';
import { ArrowLeft, ArrowRight, GitCompare } from 'lucide-react';
import { BLOG_POSTS, type BlogPostMeta } from '../data/blogPosts.ts';
import type { UpsModel } from '../types/ups.ts';

interface BlogIndexViewProps {
  onNavigate: (path: string) => void;
  onOpenQuote: (models?: string[]) => void;
}

export const BlogIndexView: React.FC<BlogIndexViewProps> = ({
  onNavigate,
  onOpenQuote,
}) => {
  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="pb-6 border-b border-slate-200">
        <div className="text-xs font-medium text-slate-500 flex items-center gap-2 mb-2">
          <span>UPSSpec Engineering Journal</span>
          <span aria-hidden="true">·</span>
          <span>Server-Room Power Architecture</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Commercial UPS Technical Guides & Comparisons
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          Data-backed engineering analyses built directly from our verified specification database of 60 rackmount and tower uninterruptible power supplies.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="border border-slate-200 rounded-lg p-6 sm:p-7 bg-white hover:border-sky-300 transition-colors"
          >
            <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-700">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{post.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h2 className="mt-2 text-xl font-bold text-slate-900 tracking-tight">
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="hover:text-sky-700 transition-colors"
              >
                {post.title}
              </a>
            </h2>

            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-3xl">
              {post.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                By {post.author} · {post.authorRole}
              </span>
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800"
              >
                <span>Read Full Comparison</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 border border-slate-200 rounded-lg p-6 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Compare All 60 Verified UPS Specifications
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Filter by brand, topology, rack height, input plug, and battery chemistry in the main directory.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md cursor-pointer"
          >
            Open UPS Directory
          </button>
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </div>
  );
};

interface BlogArticleViewProps {
  post: BlogPostMeta;
  allModels: UpsModel[];
  onNavigate: (path: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onOpenQuote: (models?: string[]) => void;
}

export const BlogArticleView: React.FC<BlogArticleViewProps> = ({
  post,
  allModels,
  onNavigate,
  onSetCompareIds,
  onOpenQuote,
}) => {
  const comparedModels = post.featuredModelIds
    .map((id) => allModels.find((m) => m.id === id))
    .filter((m): m is UpsModel => Boolean(m));

  const handleLoadIntoCompare = () => {
    onSetCompareIds([
      'apc-smt1500rm2uc',
      'apc-srt3000rmxla',
      'eaton-9px1500rt-l',
      'eaton-9px3000rt',
    ]);
    onNavigate('/compare');
  };

  return (
    <article className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-6">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-1 hover:text-slate-900 font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Blog
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700">APC Smart-UPS vs. Eaton 9PX</span>
      </nav>

      <header className="pb-6 border-b border-slate-200">
        <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2 mb-3">
          <span>{post.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{post.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>Verified against UPSSpec Database</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
          APC Smart-UPS vs. Eaton 9PX: Which Server Room UPS is Best for IT Infrastructure?
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          Selecting an Uninterruptible Power Supply for commercial server racks comes down to electrical isolation, rack-unit density, and battery lifecycle economics. Using verified specifications from the UPSSpec database, we break down how the APC Smart-UPS portfolio compares against the Eaton 9PX series across topology, chassis dimensions, and battery chemistry.
        </p>

        <div className="mt-5 text-xs text-slate-500">
          By <span className="font-medium text-slate-800">{post.author}</span> · {post.authorRole}
        </div>
      </header>

      <div className="mt-8 space-y-8 text-[15px] sm:text-base text-slate-700 leading-[1.75]">
        {/* Section 1 */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Executive Summary: Line-Interactive Efficiency vs. Double-Conversion Isolation
          </h2>
          <p>
            In modern server rooms and distributed network closets, APC by Schneider Electric and Eaton dominate rackmount power protection. However, comparing &ldquo;APC Smart-UPS&rdquo; to &ldquo;Eaton 9PX&rdquo; requires understanding an important architectural distinction right away: the mainstream <strong>APC Smart-UPS (SMT, SMX, and SMTL series)</strong> uses a <strong>Line-Interactive</strong> topology, whereas the entire <strong>Eaton 9PX</strong> family operates on an <strong>Online Double-Conversion</strong> architecture (APC&rsquo;s direct double-conversion counterpart is the <strong>Smart-UPS On-Line SRT and Smart-UPS Ultra SRTL</strong> lineup).
          </p>
          <p className="mt-4">
            That single architectural boundary drives real-world differences in transfer time, output power factor, voltage regulation, thermal efficiency, and capital cost. For branch-office wiring closets running PoE switches on clean utility power, a line-interactive APC Smart-UPS maximizes energy efficiency at up to 98.1% in Green Mode while keeping upfront hardware costs lower. Conversely, for virtualized compute clusters, SAN storage arrays, healthcare instrumentation, and generator-backed server rooms, the Eaton 9PX delivers zero-millisecond transfer time and tighter voltage/frequency conditioning.
          </p>
        </section>

        {/* Section 2 */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            UPS Topology: Line-Interactive AVR vs. Online Double-Conversion
          </h2>
          <p>
            The electrical topology of a server-room UPS determines how incoming utility power reaches your server power supplies during normal operation and brownout events. In our database, standard APC Smart-UPS units such as the{' '}
            <a
              href="/ups/apc-smart-ups-smt1500rm2uc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-smt1500rm2uc');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              SMT1500RM2UC
            </a>{' '}
            and{' '}
            <a
              href="/ups/apc-smart-ups-smt3000rm2uc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-smt3000rm2uc');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              SMT3000RM2UC
            </a>{' '}
            rely on Line-Interactive Automatic Voltage Regulation (AVR). Under normal conditions, utility AC passes directly through noise filtering and buck/boost transformers to connected loads, achieving 97.5% to 98.1% efficiency with minimal waste heat. When utility power fails completely, an internal relay transfers the load to the battery inverter within 2 to 6 milliseconds—well inside the typical 16–20 ms hold-up window of modern ATX and redundant server power supplies.
          </p>
          <p className="mt-4">
            By contrast, every model in the Eaton 9PX line—from the 120V{' '}
            <a
              href="/ups/eaton-9px-1500va-online-rt2u"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/eaton-9px-1500va-online-rt2u');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              9PX1500RT
            </a>{' '}
            up through the 208V{' '}
            <a
              href="/ups/eaton-9px-6000va-208v-3u"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/eaton-9px-6000va-208v-3u');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              9PX6K
            </a>{' '}
            and 11kVA{' '}
            <a
              href="/ups/eaton-9px-11000va-208v-6u"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/eaton-9px-11000va-208v-6u');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              9PX11K
            </a>{' '}
            —continuously rectifies incoming AC to DC and inverts it back to synthesized pure sine wave AC. Because the inverter always feeds the critical bus, transfer time during a utility outage is strictly 0 milliseconds. Double-conversion completely decouples downstream equipment from harmonic distortion, micro-transients, and generator frequency swings common during building transfer-switch tests.
          </p>
          <p className="mt-4">
            Historically, double-conversion units paid a continuous 6–9% efficiency penalty. Today, Eaton&rsquo;s Energy Saver System (ESS) on the 9PX narrows that gap considerably: while continuous online efficiency sits between 91.5% and 95.0%, ESS mode pushes efficiency to 98.0%–98.6% while retaining sub-2ms recovery to full double-conversion when disturbances occur. Likewise, if you prefer Schneider Electric&rsquo;s ecosystem with zero-millisecond isolation, APC&rsquo;s{' '}
            <a
              href="/ups/apc-smart-ups-srt3000rmxla"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-srt3000rmxla');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              Smart-UPS On-Line SRT3000RMXLA
            </a>{' '}
            delivers 94.2% online efficiency and 98.0% Eco Mode efficiency, matching Eaton 9PX performance tier for tier.
          </p>
          <p className="mt-4">
            Power factor is another decisive metric revealed in our catalog data. Older line-interactive 1500VA units like the APC SMT1500RM2UC carry a 0.67 power factor (1500 VA / 1000 W). Because modern enterprise servers use active Power Factor Correction (PFC) power supplies operating near 0.98 PF, a 1000W ceiling can become a bottleneck before VA capacity is reached. Newer Eaton 9PX models deliver 0.90 PF at 120V (1500 VA / 1350 W) and full 1.0 unity power factor on 208V global units like the{' '}
            <a
              href="/ups/eaton-9px-3000va-208v-online-2u"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/eaton-9px-3000va-208v-online-2u');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              9PX3000GRT
            </a>{' '}
            (3000 VA / 3000 W), giving IT teams up to 35% more usable real watts in the same 15A or 20A footprint.
          </p>
        </section>

        {/* Section 3 */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Rack Height, Chassis Depth, and Server Cabinet Fit
          </h2>
          <p>
            Physical rack geometry often eliminates otherwise qualified UPS candidates before electrical specs are even reviewed. Both APC Smart-UPS and Eaton 9PX standardize on 2U rackmount enclosures for 1500VA through 3000VA deployments, scaling to 3U and 4U–6U for 5kVA to 11kVA core racks. Still, subtle form-factor differences matter depending on whether you are outfitting a full-depth 42U server cabinet or a shallow wall-mount network enclosure.
          </p>
          <p className="mt-4">
            Every Eaton 9PX model from 1500VA to 3000VA ships as a <strong>Tower/Rack Convertible</strong> chassis with a rotating graphical LCD screen and included 4-post rail hardware. The Eaton 9PX1500RT measures just 17.7 inches deep at 41.7 lbs, making it slightly shallower and more than 21 lbs lighter than the dedicated 2U rackmount APC SMT1500RM2UC (18.8 inches deep, 63.1 lbs). At the 3000VA 120V tier, the Eaton 9PX3000RT requires 23.8 inches of depth (63.0 lbs), compared to 26.9 inches (97.6 lbs) for the APC SMT3000RM2UC and 25.0 inches (69.0 lbs) for the APC SRT3000RMXLA.
          </p>
          <p className="mt-4">
            Where APC pulls ahead on specialty physical footprints is ultra-short-depth and 1U edge installations. The Lithium-Ion{' '}
            <a
              href="/ups/apc-smart-ups-smtl1500rm3uc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-smtl1500rm3uc');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              APC SMTL1500RM3UC
            </a>{' '}
            trades vertical height (3U) for a remarkably shallow <strong>11.9-inch chassis depth</strong>, allowing 1350W of backup power to mount cleanly inside 14-inch or 16-inch wall-mounted telco enclosures where standard 18-inch 2U units physically cannot fit. Similarly, APC&rsquo;s 500VA{' '}
            <a
              href="/ups/apc-smart-ups-scl500rm1unc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-scl500rm1unc');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              SCL500RM1UNC
            </a>{' '}
            occupies 1U at 9.1 inches deep and weighs only 9.0 lbs, while the 5kW{' '}
            <a
              href="/ups/apc-smart-ups-ultra-srtl5krmxlt"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/apc-smart-ups-ultra-srtl5krmxlt');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              Smart-UPS Ultra SRTL5KRM2UT
            </a>{' '}
            packs 5000VA / 5000W of online double-conversion power into 2U at just 49.0 lbs—less than half the 106.0-lb weight of the 3U VRLA Eaton 9PX5K.
          </p>
        </section>

        {/* Section 4 */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Battery Chemistry: VRLA vs. Lithium-Ion Total Cost of Ownership
          </h2>
          <p>
            Battery replacement is the largest operational expense across a 10-year UPS lifecycle. Traditional Valve-Regulated Lead-Acid (VRLA) batteries—found in standard SMT, SRT, and baseline 9PX units—offer low upfront purchase cost and predictable 3-to-5-year replacement intervals when maintained in a 20°C–25°C (68°F–77°F) climate-controlled server room. However, in uncooled IDF closets where ambient temperatures climb toward 35°C–40°C, VRLA chemistry loses service life rapidly, sometimes requiring cartridge swaps every 18 to 24 months.
          </p>
          <p className="mt-4">
            Both APC and Eaton now address this thermal and maintenance bottleneck with factory Lithium-Ion models equipped with integrated Battery Management Systems (BMS). Comparing Eaton&rsquo;s VRLA 9PX1500RT against the Lithium-Ion{' '}
            <a
              href="/ups/eaton-9px-1500va-lithium-ion-2u"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ups/eaton-9px-1500va-lithium-ion-2u');
              }}
              className="text-sky-700 hover:underline font-medium"
            >
              Eaton 9PX1500RT-L
            </a>{' '}
            illustrates the immediate gains: chassis weight drops from 41.7 lbs to 34.4 lbs, 50%-load runtime rises from 16.0 minutes to 18.0 minutes (and 100%-load runtime increases from 5.5 to 7.0 minutes), and Eaton includes a cybersecurity-certified Gigabit network card plus a 5-year warranty. Across an 8-to-10-year service window, eliminating two VRLA battery swap cycles and associated remote site technician dispatches routinely offsets the higher initial capital expenditure of Lithium-Ion hardware.
          </p>
          <p className="mt-4">
            Runtime scalability is another critical differentiator. Standard APC SMT units (SMT1500RM2UC, SMT3000RM2UC) and the SMTL1500RM3UC use internal batteries only and do not support external battery packs. If your SLA requires 30 to 90 minutes of extended runtime during generator start delays or prolonged outages, you must step up to APC&rsquo;s Smart-UPS X (SMX) or On-Line SRT/SRTL families, or choose any Eaton 9PX model—every single Eaton 9PX unit in our directory supports daisy-chained External Battery Modules (EBMs) with automatic detection.
          </p>
        </section>

        {/* Section 5: Data Comparison Summary Table */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Data Comparison Summary: APC Smart-UPS vs. Eaton 9PX Models
          </h2>
          <p className="mb-4 text-sm text-slate-600">
            All specifications below are pulled directly from the verified UPSSpec database. Click any model SKU to inspect complete receptacle layouts, input plugs, and source datasheets.
          </p>

          <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-3 px-4">Model / SKU</th>
                    <th className="py-3 px-3">Topology</th>
                    <th className="py-3 px-3 text-right">VA / Watts</th>
                    <th className="py-3 px-3">Rack / Depth</th>
                    <th className="py-3 px-3">Battery</th>
                    <th className="py-3 px-3 text-right">50% / 100% Runtime</th>
                    <th className="py-3 px-4 text-right">Ext. Batt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparedModels.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4">
                        <a
                          href={`/ups/${m.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/ups/${m.slug}`);
                          }}
                          className="font-semibold text-sky-700 hover:text-sky-900 hover:underline block"
                        >
                          {m.sku}
                        </a>
                        <span className="text-xs text-slate-500">{m.brand}</span>
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700">{m.topology}</td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-900">
                        {m.capacityVA.toLocaleString()} VA / {m.capacityWatts.toLocaleString()} W
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-xs text-slate-700">
                        {m.rackHeightLabel} · {m.depthInches}&quot; D
                      </td>
                      <td className="py-3 px-3 text-xs font-medium text-slate-800">
                        {m.batteryType}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-xs text-slate-700">
                        {m.runtimeHalfLoadMin}m / {m.runtimeFullLoadMin}m
                      </td>
                      <td className="py-3 px-4 text-right text-xs text-slate-700">
                        {m.externalBatterySupport ? 'Yes' : 'No'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleLoadIntoCompare}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>Open these models in the interactive Side-by-Side Comparison Matrix</span>
            </button>
          </div>
        </section>

        {/* Section 6 */}
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Deployment Verdict: Choosing the Best UPS for Your IT Infrastructure
          </h2>
          <p>
            Neither lineup wins universally; the optimal choice depends on your electrical tolerance, rack constraints, and site staffing:
          </p>
          <ul className="mt-4 space-y-3 list-disc pl-5">
            <li>
              <strong>Choose APC Smart-UPS (SMT / SMTL) for Distributed Edge Closets and Shallow Racks:</strong> When outfitting branch-office IDF closets, retail PoE stacks, or shallow wall-mount enclosures (11.9&quot; depth on the SMTL1500RM3UC), APC&rsquo;s line-interactive units deliver up to 98.1% efficiency and SmartConnect cloud visibility at a lower per-rack acquisition cost.
            </li>
            <li>
              <strong>Choose Eaton 9PX for Core Server Rooms and Virtualized Clusters:</strong> If your racks host mission-critical compute, SAN storage, or backup generators, the Eaton 9PX series provides zero-millisecond double-conversion protection, external battery pack expandability across every capacity tier, higher 0.90–1.0 power factors, and included Gigabit network management on 9PX Lithium-Ion and 5kVA+ models.
            </li>
            <li>
              <strong>Choose Lithium-Ion (Eaton 9PX-L or APC SMTL / Smart-UPS Ultra) for Unstaffed Sites:</strong> For remote facilities lacking on-site IT staff or precision HVAC, Lithium-Ion eliminates mid-lifecycle VRLA battery replacements and handles higher ambient temperatures without premature failure.
            </li>
          </ul>
        </section>
      </div>

      {/* Directory Call to Action */}
      <section className="mt-12 border border-slate-200 rounded-lg p-6 sm:p-8 bg-slate-50">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          Explore Full Technical Specs Across All 60 Server-Room UPS Models
        </h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-2xl">
          Ready to verify input plugs (NEMA 5-15P, L5-30P, L6-30P), output receptacles (C13, C19, 5-20R), and exact rack depths for your cabinets? Filter APC, Eaton, CyberPower, Tripp Lite, and Vertiv units side by side in the UPSSpec directory.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-md transition-colors cursor-pointer"
          >
            <span>Browse UPSSpec Directory</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleLoadIntoCompare}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
          >
            <GitCompare className="w-4 h-4" />
            <span>Compare APC vs. Eaton 9PX</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenQuote([
                'APC Smart-UPS SMT1500RM2UC',
                'Eaton 9PX1500RT-L',
                'Eaton 9PX3000RT',
              ])
            }
            className="px-4 py-2.5 text-sm font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
          >
            Request Enterprise Quote
          </button>
        </div>
      </section>
    </article>
  );
};
