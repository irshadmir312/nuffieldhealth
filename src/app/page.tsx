"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import {
  Building2, TrendingUp, TrendingDown, AlertTriangle, Target,
  Menu, X, FileText, ArrowUpRight, BarChart3, Users, HeartPulse,
  Activity, Shield, Lightbulb, Printer, ArrowUp, Hospital,
  Dumbbell, Stethoscope, Briefcase, Moon, Sun, Maximize2,
  Download, Bookmark, BookmarkCheck, ExternalLink, Share2,
  Link2, Check, ChevronRight, Clock, CalendarDays, Scale,
  ArrowRight, Eye, Type, Minus, Plus, RotateCcw, ChevronsUpDown,
  Search, ArrowDownUp, ArrowLeft, ChevronUp, ChevronDown,
  Copy, Trophy, PoundSterling, Handshake, Gem, Zap, Layout,
  ChevronLeft, Info, BookOpen, Quote, Pin, Image, Highlighter, ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

/* ─────────── NAVIGATION ITEMS ─────────── */
const NAV_ITEMS = [
  { id: "executive-summary", label: "Executive Summary", icon: FileText, shortLabel: "Exec" },
  { id: "corporate-context", label: "Corporate Context", icon: Building2, shortLabel: "Corp" },
  { id: "financial-performance", label: "Ten-Year Financials", icon: BarChart3, shortLabel: "Fin" },
  { id: "real-issues", label: "Key Issues", icon: AlertTriangle, shortLabel: "Issues" },
  { id: "market-outlook", label: "Market Outlook", icon: Target, shortLabel: "Market" },
  { id: "recommendations", label: "Recommendations", icon: Lightbulb, shortLabel: "Recs" },
  { id: "caveats", label: "Caveats & Notes", icon: Shield, shortLabel: "Notes" },
  { id: "sources", label: "Sources", icon: FileText, shortLabel: "Src" },
];

/* ─────────── FINANCIAL DATA ─────────── */
const FINANCIAL_TIMELINE = [
  { year: 2016, income: "840.0", incomeNum: 840, surplus: "+2.6", ebitda: "n/d", socialValue: "n/d", notes: "Acquired 35 Virgin Active gyms", highlight: false },
  { year: 2017, income: "909.0", incomeNum: 909, surplus: "(23.8)", ebitda: "n/d", socialValue: "n/d", notes: "Restructuring; onerous-lease charges", highlight: true },
  { year: 2018, income: "945.8", incomeNum: 946, surplus: "n/d", ebitda: "n/d", socialValue: "n/d", notes: "31 hospitals, 111 gyms", highlight: false },
  { year: 2019, income: "993.3", incomeNum: 993, surplus: "n/d", ebitda: "n/d", socialValue: "n/d", notes: "Pre-pandemic peak", highlight: true },
  { year: 2020, income: "779.9", incomeNum: 780, surplus: "n/d", ebitda: "n/d", socialValue: "2.6", notes: "COVID; NHS block-booked estate", highlight: false },
  { year: 2021, income: "995.6", incomeNum: 996, surplus: "(32.8)", ebitda: "n/d", socialValue: "18.0", notes: "Aspen acquisition; recovery", highlight: true },
  { year: 2022, income: "1,240", incomeNum: 1240, surplus: "(62.6)", ebitda: "70.4", socialValue: "72.0", notes: "Energy costs +£33m to £58.1m", highlight: false },
  { year: 2023, income: "1,358", incomeNum: 1358, surplus: "(64.0)", ebitda: "78.4", socialValue: "100.0", notes: "Hospital demand surge", highlight: true },
  { year: 2024, income: "1,453", incomeNum: 1453, surplus: "(36.4)", ebitda: "~92", socialValue: "126.0", notes: "Hospital rev. £1,030.4m", highlight: false },
  { year: 2025, income: "1,480", incomeNum: 1480, surplus: "(58.8)", ebitda: "~123", socialValue: "166.0", notes: "Record EBITDA; non-cash adj.", highlight: true },
];
const MAX_INCOME = 1480;

const DIVISIONAL_DATA = [
  { year: 2020, hospitals: "557.2", fitness: "n/d", yoyHosp: "—", yoyFit: "—", comment: "COVID trough", highlight: false },
  { year: 2021, hospitals: "715.7", fitness: "n/d", yoyHosp: "+£158.5m", yoyFit: "—", comment: "Rebound", highlight: true },
  { year: 2022, hospitals: "826.0", fitness: "342.0", yoyHosp: "+£110m", yoyFit: "+£100m+", comment: "Gym members +10% to 365k", highlight: false },
  { year: 2023, hospitals: "967.4", fitness: "365.6", yoyHosp: "+£141m", yoyFit: "+£24m", comment: "Diagnostics +10.3%", highlight: true },
  { year: 2024, hospitals: "1,030.4", fitness: "397.6", yoyHosp: "+£63m", yoyFit: "+£32m", comment: "PMI & NHS growth", highlight: false },
  { year: 2025, hospitals: "+£34.6m", fitness: "+£12.3m", yoyHosp: "+3.3%", yoyFit: "+3.7%", comment: "302k+ inpatient services", highlight: true },
];

const COMPETITOR_DATA = [
  { arena: "Private hospitals", competitors: "Spire, Circle Health, Ramsay UK, HCA, Bupa (Cromwell)", benchmark: "Spire 2025: £1.58bn rev.", highlight: false },
  { arena: "Fitness (premium)", competitors: "David Lloyd, Virgin Active, Bannatyne", benchmark: "Record sector highs 2025", highlight: true },
  { arena: "Fitness (value)", competitors: "PureGym, The Gym Group, JD Gyms", benchmark: "PureGym +43 sites (yr to Mar 2025)", highlight: false },
];

const SOURCES = [
  "Nuffield Health, Annual Reports & Accounts 2016–2025 (nuffieldhealth.com).",
  "Nuffield Health, Social Impact Report 2025.",
  "Charity Commission for England & Wales, charity no. 205533.",
  "Companies House, company no. 00576970 (GOV.UK).",
  "Civil Society News — income/deficit/CEO pay reporting, 2016–2026.",
  "Third Sector — 2022 results coverage.",
  "Health & Protection (healthcareandprotection.com) — 2025 results & Aspen deal.",
  "Health Club Management / Leisure Opportunities — social value 2025.",
  "LaingBuisson — Private Acute Healthcare UK Market Report (10th ed.) & press releases (£13.79bn 2024; £12.4bn 2023).",
  "LaingBuisson Events — Private Acute/Healthcare Summit (P. Dawkes panel).",
  "Leisure DB — State of the UK Fitness Industry Report 2025.",
  "ukactive — UK Health & Fitness Market Report 2026.",
  "Savills Research — UK health & fitness sector.",
  "NHS England — RTT waiting-list statistics 2026.",
  "The Health Foundation — elective recovery analysis 2025–26.",
  "House of Commons Library — NHS Key Statistics (CBP 07281).",
  "British Medical Association — NHS backlog data analysis.",
  "PHIN — Private market updates.",
  "Spire Healthcare — FY2025 results, H125 results, earnings call (5 Mar 2026).",
  "Trustpilot — Nuffield Health reviews (nuffieldhealth.com).",
  "Wikipedia — Nuffield Health (corporate chronology, cross-checked).",
];

/* ─────────── GLOSSARY TERMS ─────────── */
const GLOSSARY_TERMS = [
  { term: "EBITDA", def: "Earnings Before Interest, Taxes, Depreciation & Amortization. A measure of operating profitability that strips out non-cash and financing costs." },
  { term: "PMI", def: "Private Medical Insurance. Insurance policy that covers the cost of private healthcare treatment, bypassing NHS queues." },
  { term: "Social Value", def: "A quantified estimate of the broader social benefit a charity delivers, including volunteer hours, community programmes, and health outcomes." },
  { term: "NHS RTT", def: "National Health Service Referral-to-Treatment. The standard 18-week target from GP referral to hospital treatment." },
  { term: "LaingBuisson", def: "Leading UK healthcare market intelligence provider. Their Private Acute Healthcare UK Market Report is the industry benchmark." },
  { term: "Onerous Lease", def: "A lease where the costs exceed the economic benefits. IFRS accounting requires immediate recognition of the liability." },
  { term: "Non-cash adjustment", def: "An accounting entry that does not involve actual cash flow, e.g. fair-value revaluation of lease liabilities or depreciation." },
  { term: "Connected Health", def: "Nuffield Health's integrated model connecting hospitals, fitness centres, clinics, and digital health tools into a single patient journey." },
  { term: "CDC", def: "Community Diagnostic Centre. NHS-funded diagnostic hubs designed to reduce waiting lists by providing scans and tests outside hospitals." },
  { term: "ICB", def: "Integrated Care Board. NHS organisations responsible for planning and commissioning healthcare services in their local area." },
];

/* ─────────── QUICK FACTS ─────────── */
const QUICK_FACTS = [
  "Nuffield Health is the UK's largest healthcare charity by income.",
  "The UK private acute healthcare market is worth £13.8bn (LaingBuisson, 2024).",
  "NHS waiting lists peaked at ~7.7m in September 2023 before falling to 7.22m by April 2026.",
];

/* ─────────── ISSUE DATA FOR COLLAPSIBLES ─────────── */
const ISSUES = [
  {
    id: "issue-1", num: "3.1", title: "Ageing Gym Equipment & Deferred Maintenance", severity: "high",
    content: (
      <>
        <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">This is the most consistent, specific and reputationally damaging theme in customer feedback. Verbatim Trustpilot reviews describe:</p>
        <div className="space-y-2 mb-4 ml-2">
          {[
            'Equipment "over 10 years old … past its commercial life" and, at one club, "at least 1/3 of the gym equipment … totally out of order".',
            'Changing rooms with "tiles falling off the walls, sinks not working, broken lockers with rusty fittings".',
            'A Farnborough member: paying £60/month yet unable to do "70% of my workout due to poorly maintained equipment".',
            'Refits "continually being deferred", with head office — not local staff — controlling refit timing.',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg p-3 border-l-[3px] border-[#BE3C3C]/40 trustpilot-quote">
              <span className="text-[#0078AA] dark:text-[#0099CC] mt-0.5 text-lg leading-none">&ldquo;</span>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">{item}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-800 dark:text-gray-300 mb-4">Positively, targeted investment is happening: a <strong>full gym refit and environment overhaul at Nuffield Health Crawley</strong> was completed in 2025 — evidence the refresh programme exists but is not yet keeping pace with the estate.</p>
        <div className="callout-box dark:bg-[#BE3C3C]/5 dark:border-l-[#BE3C3C]">
          <p className="callout-title text-[#BE3C3C] dark:text-[#E85555]"><AlertTriangle className="inline h-4 w-4 mr-1.5 -mt-0.5" />Why It Matters Commercially</p>
          <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">Nuffield&apos;s premium positioning (£50–£65/month) is only defensible if the physical product is demonstrably premium. When members compare a £64/month Nuffield club unfavourably with £18–£40 budget/local-authority gyms <em>on equipment condition</em>, the price premium becomes a churn driver rather than a value signal.</p>
        </div>
        <ZoomableFigure src="/charts/gym_complaints_breakdown.png" alt="Gym Complaint Breakdown" caption={<><strong>Figure 4.</strong> Complaint themes from Trustpilot reviews of Fitness &amp; Wellbeing centres (illustrative categorisation of a self-selected sample — see report caveats).</>} />
      </>
    ),
  },
  {
    id: "issue-2", num: "3.2", title: "Pricing vs Perceived Value", severity: "medium",
    content: <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Members repeatedly cite annual price increases against <em>declining</em> service, alongside opaque or hard-to-exit cancellation terms (e.g. a long-standing St Albans member describing membership prices rising &ldquo;despite declining service&rdquo; and difficulty cancelling). The risk is a value-perception gap widening precisely as budget operators raise quality.</p>,
  },
  {
    id: "issue-3", num: "3.3", title: "Low-Margin, Capital-Hungry Fitness Division", severity: "medium",
    content: <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Fitness grew just £12.3m in 2025 versus hospitals&apos; £34.6m. The estate is energy-intensive (pools, saunas) — a major reason energy costs spiked £33m in 2022. Every deferred refit trades short-term cash for long-term retention risk.</p>,
  },
  {
    id: "issue-4", num: "3.4", title: "Competitive Intensity", severity: "low",
    content: (
      <>
        <div className="grid gap-3 mb-4 sm:grid-cols-3">
          {COMPETITOR_DATA.map((row, i) => {
            const icons = [Hospital, Dumbbell, Activity];
            const Icon = icons[i] || Activity;
            return (
              <div key={row.arena} className="competitor-card pl-5">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-4 w-4 text-[#0078AA] dark:text-[#0099CC]" />
                  <span className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4]">{row.arena}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-1.5">{row.competitors}</p>
                <p className="text-[11px] font-medium text-[#4B5563] dark:text-gray-500 bg-gray-50 dark:bg-gray-800/50 rounded px-2 py-1">{row.benchmark}</p>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-[#6E7682] dark:text-gray-500 mb-4 italic">Table 3. Selected competitor context (latest reported figures).</p>
        <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300"><strong>Spire</strong> reported FY2025 total revenue up 4.5% to £1.58bn and adjusted EBITDA up 3.2% to £268.6m — a useful margin benchmark. <strong>PureGym added 43 UK sites</strong> in the 12 months to 31 March 2025, per Leisure DB.</p>
      </>
    ),
  },
  {
    id: "issue-5", num: "3.5", title: "NHS-Commissioning Volatility", severity: "high",
    content: <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">The independent sector&apos;s NHS-funded income is tightening. Spire&apos;s CFO warned on its FY2025 earnings call (5 March 2026) that &ldquo;multiple integrated care boards have imposed activity management plans … we expect NHS revenue to be down about 25% in Q1&rdquo; 2026, with NHS work representing 30% of hospital revenue — a &ldquo;material uncertainty.&rdquo; Nuffield&apos;s NHS-funded activity (Patient Choice, community diagnostic centres, waiting-list initiatives) faces the same headwind.</p>,
  },
  {
    id: "issue-6", num: "3.6", title: "Workforce and Digital/BI Maturity", severity: "medium",
    content: <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Staff-related costs rose to £566m in 2025 while average headcount fell 4% to 18,566 — a productivity/efficiency signal. On digital, Nuffield delivered a <strong>consultant-booking integration with Bupa</strong>, indicating active but still-maturing interoperability. Data/BI maturity and a fully &ldquo;connected&rdquo; digital member–patient journey remain a gap versus the strategic promise of the connected-health model.</p>,
  },
];

/* ─────────── SORTABLE TABLE HOOK ─────────── */
type SortDir = "asc" | "desc" | null;
function useSortableTable<T>(data: T[], defaultKey: string) {
  const [sortKey, setSortKey] = useState<string>(defaultKey);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const toggleSort = useCallback((key: string) => {
    if (sortKey === key) {
      setSortDir((d) => d === "asc" ? "desc" : d === "desc" ? null : "asc");
      if (sortDir === "desc") setSortKey(key);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }, [sortKey, sortDir]);
  const sorted = useMemo(() => {
    if (!sortDir || !sortKey) return data;
    return [...data].sort((a, b) => {
      const av = (a as Record<string, unknown>)[sortKey];
      const bv = (b as Record<string, unknown>)[sortKey];
      if (typeof av === "number" && typeof bv === "number") return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc" ? String(av ?? "").localeCompare(String(bv ?? "")) : String(bv ?? "").localeCompare(String(av ?? ""));
    });
  }, [data, sortKey, sortDir]);
  return { sorted, sortKey, sortDir, toggleSort };
}

/* ─────────── ANIMATED SECTION WRAPPER ─────────── */
function AnimatedSection({ children, id, className = "" }: { children: React.ReactNode; id: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return <div id={id} ref={ref} className={`scroll-mt-20 transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>{children}</div>;
}

/* ─────────── CHARTS REGISTRY ─────────── */
const CHARTS = [
  { src: "/charts/cover_revenue_socialvalue_dual.png", alt: "Income vs. Social Value, 2016–2025" },
  { src: "/charts/revenue_trend_2016_2026.png", alt: "Revenue Trend 2016-2025" },
  { src: "/charts/deficit_vs_ebitda.png", alt: "Deficit vs EBITDA" },
  { src: "/charts/divisional_revenue_split.png", alt: "Divisional Revenue Split" },
  { src: "/charts/gym_complaints_breakdown.png", alt: "Gym Complaint Breakdown" },
  { src: "/charts/nhs_waitinglist_trajectory.png", alt: "NHS Waiting List Trajectory" },
];

/* ─────────── CHART MODAL (with prev/next) ─────────── */
function ChartModal({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const [currentIdx, setCurrentIdx] = useState(CHARTS.findIndex((c) => c.src === src));
  const chart = CHARTS[currentIdx] || CHARTS[0];
  const goPrev = useCallback(() => setCurrentIdx((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setCurrentIdx((i) => Math.min(CHARTS.length - 1, i + 1)), []);
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", h); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose, goPrev, goNext]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 px-5 py-3 flex items-center justify-between rounded-t-xl z-10">
          <div className="flex items-center gap-2 min-w-0">
            <button onClick={goPrev} disabled={currentIdx === 0} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-20" aria-label="Previous chart"><ChevronLeft className="h-4 w-4 text-gray-500" /></button>
            <p className="text-sm font-semibold text-[#002D72] dark:text-[#4DA3D4] truncate">{chart.alt}</p>
            <button onClick={goNext} disabled={currentIdx === CHARTS.length - 1} className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-20" aria-label="Next chart"><ChevronRight className="h-4 w-4 text-gray-500" /></button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#6E7682] dark:text-gray-500 hidden sm:inline">{currentIdx + 1}/{CHARTS.length}</span>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Close"><X className="h-5 w-5 text-gray-500" /></button>
          </div>
        </div>
        <div className="p-4"><img key={chart.src} src={chart.src} alt={chart.alt} className="w-full h-auto" /></div>
        <div className="px-5 pb-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {CHARTS.map((_, i) => (
              <button key={i} onClick={() => setCurrentIdx(i)} className={`w-2 h-2 rounded-full transition-all ${i === currentIdx ? "bg-[#002D72] dark:bg-[#4DA3D4] w-5" : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400"}`} aria-label={`Go to chart ${i + 1}`} />
            ))}
          </div>
          <a href={chart.src} download className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0078AA] dark:text-[#0099CC] hover:underline"><Download className="h-3.5 w-3.5" /> Download PNG</a>
        </div>
      </div>
    </div>
  );
}

/* ─────────── ANIMATED COUNTER ─────────── */
function AnimatedCounter({ value, prefix = "", suffix = "", duration = 1200 }: { value: number; prefix?: string; suffix?: string; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); obs.unobserve(el); } }, { threshold: 0.3 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    let frame: number;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - pct, 3);
      setDisplay(Math.round(eased * value));
      if (pct < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [started, value, duration]);
  return <span ref={ref}>{prefix}{display.toLocaleString()}{suffix}</span>;
}

/* ─────────── ZOOMABLE FIGURE ─────────── */
function ZoomableFigure({ src, alt, caption }: { src: string; alt: string; caption: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (<>
    <div className="figure-container group cursor-pointer" onClick={() => setOpen(true)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") setOpen(true); }}>
      <span className="enlarge-hint">Click to enlarge</span>
      <div className="relative overflow-hidden rounded-md">
        <img src={src} alt={alt} className="w-full h-auto rounded-md transition-transform duration-300 group-hover:scale-[1.02]" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-gray-800/90 rounded-full p-2.5 shadow-lg"><Maximize2 className="h-5 w-5 text-[#002D72] dark:text-[#4DA3D4]" /></div>
        </div>
      </div>
      <p className="figure-caption">{caption}</p>
    </div>
    {open && <ChartModal src={src} alt={alt} onClose={() => setOpen(false)} />}
  </>);
}

/* ─────────── COLLAPSIBLE SECTION ─────────── */
function CollapsibleSection({ title, num, severity, children, defaultOpen = false, forceOpen }: { title: string; num: string; severity: string; children: React.ReactNode; defaultOpen?: boolean; forceOpen?: boolean }) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const open = forceOpen !== undefined ? forceOpen : localOpen;
  const SevIcon = severity === "high" ? AlertTriangle : severity === "medium" ? Info : Minus;
  const sevClass = severity === "high" ? "sev-badge-high" : severity === "medium" ? "sev-badge-medium" : "sev-badge-low";
  const sevLabel = severity === "high" ? "High" : severity === "medium" ? "Medium" : "Low";
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden mb-4 transition-colors">
      <button onClick={() => setLocalOpen(!localOpen)} className={`w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left ${open ? "collapsible-open-header" : ""}`}>
        <ChevronRight className={`h-4 w-4 text-[#6E7682] dark:text-gray-500 transition-transform duration-200 flex-shrink-0 ${open ? "rotate-90" : ""}`} />
        <span className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4] flex-shrink-0">{num}</span>
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex-1">{title}</span>
        <span className={`sev-badge ${sevClass}`}><SevIcon className="h-3 w-3" />{sevLabel}</span>
      </button>
      {open && <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-800 collapsible-content">{children}</div>}
    </div>
  );
}

/* ─────────── INCOME BAR ─────────── */
function IncomeBar({ value, max }: { value: number; max: number }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="hidden sm:block w-20 h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden ml-2 flex-shrink-0" title={`${value}m / ${max}m`}>
      <div className="h-full rounded-full bg-gradient-to-r from-[#002D72] to-[#0078AA] transition-all duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ─────────── SHARE TOAST ─────────── */
function ShareToast({ show, onDone }: { show: boolean; onDone: () => void }) {
  useEffect(() => { if (show) { const t = setTimeout(onDone, 2000); return () => clearTimeout(t); } }, [show, onDone]);
  if (!show) return null;
  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#002D72] text-white px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 text-sm font-medium animate-fade-in-up no-print">
      <Check className="h-4 w-4 text-[#34D399]" /> Link copied to clipboard
    </div>
  );
}

/* ─────────── COPY TABLE BUTTON (DROPDOWN) ─────────── */
function CopyTableButton({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  const handleCopyCSV = useCallback(() => {
    const csv = [headers.join(","), ...rows.map((r) => r.map((v) => `"${v}"`).join(","))].join("\n");
    navigator.clipboard.writeText(csv).then(() => { setCopied("csv"); setTimeout(() => { setCopied(null); setOpen(false); }, 1500); }).catch(() => {});
  }, [headers, rows]);

  const handleCopyMarkdown = useCallback(() => {
    const pad = (s: string | number) => String(s).length;
    const colWidths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => pad(r[i] ?? ""))));
    const fmtRow = (cells: (string | number)[], pad = false) => cells.map((c, i) => pad ? String(c).padEnd(colWidths[i]) : String(c).padEnd(colWidths[i])).join(" | ");
    const md = [`| ${fmtRow(headers)} |`, `| ${colWidths.map((w) => "-".repeat(w)).join(" | ")} |`, ...rows.map((r) => `| ${fmtRow(r, true)} |`)].join("\n");
    navigator.clipboard.writeText(md).then(() => { setCopied("md"); setTimeout(() => { setCopied(null); setOpen(false); }, 1500); }).catch(() => {});
  }, [headers, rows]);

  return (
    <div className="export-dropdown no-print" ref={menuRef}>
      <button onClick={() => setOpen(!open)} className="copy-btn">
        {copied ? <><Check className="h-3 w-3" /> Copied!</> : <><Copy className="h-3 w-3" /> Export</>}
      </button>
      {open && (
        <div className="export-dropdown-menu">
          <button className="export-dropdown-item" onClick={handleCopyCSV}>
            <Copy className="h-3.5 w-3.5 text-[#6E7682] dark:text-gray-400" />
            {copied === "csv" ? "Copied!" : "Copy as CSV"}
          </button>
          <button className="export-dropdown-item" onClick={handleCopyMarkdown}>
            <FileText className="h-3.5 w-3.5 text-[#6E7682] dark:text-gray-400" />
            {copied === "md" ? "Copied!" : "Copy as Markdown"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────── SEARCH OVERLAY ─────────── */
function SearchOverlay({ open, onClose, searchKey }: { open: boolean; onClose: () => void; searchKey: number }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [activeResult, setActiveResult] = useState(0);

  const results = useMemo(() => {
    if (!query.trim() || query.length < 2) return [];
    const q = query.toLowerCase();
    const items: { id: string; title: string; snippet: string; icon: typeof FileText }[] = [];
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (!el) return;
      const text = el.textContent || "";
      const lower = text.toLowerCase();
      if (lower.includes(q)) {
        const idx = lower.indexOf(q);
        const start = Math.max(0, idx - 40);
        const end = Math.min(text.length, idx + q.length + 60);
        const snippet = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
        items.push({ id: item.id, title: item.label, snippet, icon: item.icon });
      }
    });
    return items.slice(0, 8);
  }, [query]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); if (open) onClose(); }
      if (e.key === "Escape" && open) onClose();
      if (!open) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setActiveResult((p) => Math.min(results.length - 1, p + 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setActiveResult((p) => Math.max(0, p - 1)); }
      if (e.key === "Enter" && results[activeResult]) { document.getElementById(results[activeResult].id)?.scrollIntoView({ behavior: "smooth" }); onClose(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose, results, activeResult]);

  /* Scroll active result into view */
  useEffect(() => {
    if (!resultsRef.current) return;
    const items = resultsRef.current.querySelectorAll(".search-result-item");
    items[activeResult]?.scrollIntoView({ block: "nearest" });
  }, [activeResult]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div className="relative w-full max-w-xl mx-4 bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-gray-800">
          <Search className="h-5 w-5 text-[#6E7682] dark:text-gray-500 flex-shrink-0" />
          <input ref={inputRef} type="text" value={query} onChange={(e) => { setQuery(e.target.value); setActiveResult(0); }} placeholder="Search report content…" className="search-input flex-1 py-3.5 bg-transparent text-gray-900 dark:text-gray-100 text-sm border-none outline-none" autoFocus />
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className="kbd">Esc</span>
          </div>
        </div>
        <div ref={resultsRef} className="max-h-[50vh] overflow-y-auto custom-scrollbar">
          {query.length < 2 && (
            <div className="px-4 py-8 text-center text-sm text-[#6E7682] dark:text-gray-500">
              <p className="mb-2">Type at least 2 characters to search</p>
              <p className="text-xs">Searches all report sections, tables, and charts</p>
            </div>
          )}
          {query.length >= 2 && results.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-[#6E7682] dark:text-gray-500">
              <p>No results found for &ldquo;{query}&rdquo;</p>
            </div>
          )}
          {results.map((r, idx) => {
            const Ic = r.icon;
            return (
              <button key={r.id} onClick={() => { document.getElementById(r.id)?.scrollIntoView({ behavior: "smooth" }); onClose(); }}
                className={`search-result-item w-full text-left px-4 py-3 flex items-start gap-3 border-b border-gray-100 dark:border-gray-800/50 last:border-b-0 transition-colors ${idx === activeResult ? "bg-[#E9F1F7] dark:bg-gray-800" : ""}`}>
                <Ic className={`h-4 w-4 mt-0.5 flex-shrink-0 ${idx === activeResult ? "text-[#002D72] dark:text-[#4DA3D4]" : "text-[#0078AA] dark:text-[#0099CC]"}`} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#002D72] dark:text-[#4DA3D4]">{r.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">{r.snippet}</p>
                </div>
              </button>
            );
          })}
        </div>
        {results.length > 0 && (
          <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800 text-[10px] text-[#6E7682] dark:text-gray-500 flex items-center justify-between">
            <span>{results.length} result{results.length !== 1 ? "s" : ""} found</span>
            <div className="flex items-center gap-1"><span className="kbd">↑↓</span> <span>navigate</span> <span className="kbd">↵</span> <span>open</span></div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────── SORT INDICATOR ─────────── */
function SortHeader({ label, column, sortKey, sortDir, onSort, className = "" }: { label: string; column: string; sortKey: string; sortDir: SortDir; onSort: (k: string) => void; className?: string }) {
  const isActive = sortKey === column;
  return (
    <th className={`sortable ${isActive ? (sortDir === "asc" ? "sort-asc" : sortDir === "desc" ? "sort-desc" : "") : ""} ${className}`} onClick={() => onSort(column)}>
      <span className="flex items-center gap-1">
        {label}
        <span className="sort-indicator">
          <span className="sort-up">▲</span>
          <span className="sort-down">▼</span>
        </span>
      </span>
    </th>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════ */
export default function ReportPage() {
  const [activeSection, setActiveSection] = useState("executive-summary");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [bookmarkedSections, setBookmarkedSections] = useState<Set<string>>(new Set());
  const [shareToast, setShareToast] = useState(false);
  const [estimatedReadTime] = useState(18);
  const [fontSize, setFontSize] = useState(100);
  const [issuesExpanded, setIssuesExpanded] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const [navPulseId, setNavPulseId] = useState<string | null>(null);
  const [readingMode, setReadingMode] = useState<"comfortable" | "compact">("comfortable");
  const [completedSections, setCompletedSections] = useState<Set<string>>(new Set());
  const [highlightedRows, setHighlightedRows] = useState<Set<string>>(new Set());
  const [chartGalleryOpen, setChartGalleryOpen] = useState<string | null>(null);
  const [highlightMode, setHighlightMode] = useState(false);
  const [fabOpen, setFabOpen] = useState(false);
  const [lastPosition, setLastPosition] = useState<string | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<Map<string, { text: string; color: string }>>(new Map());
  const fabCollapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [highlightCount, setHighlightCount] = useState(0);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [glossarySearch, setGlossarySearch] = useState("");
  const [quickFactsDismissed, setQuickFactsDismissed] = useState(false);
  const [quickFactIdx, setQuickFactIdx] = useState(0);

  /* Computed: remaining read time */
  const remainingMinutes = Math.max(0, Math.round((100 - progress) / 100 * 18));

  /* Sortable financial table */
  const finSort = useSortableTable(FINANCIAL_TIMELINE, "year");
  /* Sortable divisional table */
  const divSort = useSortableTable(DIVISIONAL_DATA, "year");

  /* YoY income change map for sparkline tooltips */
  const yoyMap = useMemo(() => {
    const map = new Map<number, string>();
    FINANCIAL_TIMELINE.forEach((r, i) => {
      if (i > 0) {
        const prev = FINANCIAL_TIMELINE[i - 1].incomeNum;
        const change = ((r.incomeNum - prev) / prev * 100).toFixed(1);
        map.set(r.year, `${change >= 0 ? "+" : ""}${change}%`);
      } else {
        map.set(r.year, "—");
      }
    });
    return map;
  }, []);

  /* Filtered glossary terms */
  const filteredGlossary = useMemo(() => {
    if (!glossarySearch.trim()) return GLOSSARY_TERMS;
    const q = glossarySearch.toLowerCase();
    return GLOSSARY_TERMS.filter((t) => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q));
  }, [glossarySearch]);

  useEffect(() => { document.documentElement.classList.toggle("dark", darkMode); }, [darkMode]);
  useEffect(() => { document.documentElement.style.fontSize = `${fontSize}%`; }, [fontSize]);
  useEffect(() => { document.body.classList.toggle("reading-compact", readingMode === "compact"); return () => document.body.classList.remove("reading-compact"); }, [readingMode]);

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY;
      setShowBackToTop(sy > 600);
      setScrolled(sy > 10);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? (sy / docH) * 100 : 0);
      const sections = NAV_ITEMS.map((item) => ({ id: item.id, el: document.getElementById(item.id) }));
      const current = sections.find((s) => { if (!s.el) return false; const r = s.el.getBoundingClientRect(); return r.top <= 100 && r.bottom > 100; });
      if (current) setActiveSection(current.id);
      /* Track completed sections (scrolled past) */
      setCompletedSections((prev) => {
        const next = new Set(prev);
        sections.forEach((s) => { if (s.el && s.el.getBoundingClientRect().bottom < 200) next.add(s.id); });
        return next;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Keyboard shortcuts */
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setSearchOpen((o) => !o); setSearchKey((k) => k + 1); }
      if (e.key === "Escape" && glossaryOpen) { setGlossaryOpen(false); setGlossarySearch(""); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [glossaryOpen]);

  /* Quick facts rotation */
  useEffect(() => {
    if (quickFactsDismissed) return;
    const timer = setInterval(() => {
      setQuickFactIdx((i) => (i + 1) % QUICK_FACTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [quickFactsDismissed]);

  /* Highlight mode: mouseup handler on main */
  const handleMainMouseUp = useCallback(() => {
    if (!highlightMode) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const text = sel.toString().trim();
    if (text.length < 3) return;
    const mainEl = mainRef.current;
    if (!mainEl) return;
    if (!mainEl.contains(range.commonAncestorContainer)) return;
    try {
      const mark = document.createElement("mark");
      mark.className = "user-highlight";
      range.surroundContents(mark);
      const id = `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      mark.id = id;
      highlightsRef.current.set(id, { text, color: "gold" });
      setHighlightCount(highlightsRef.current.size);
      sel.removeAllRanges();
    } catch {
      /* cross-element selection: skip */
    }
  }, [highlightMode]);

  const clearHighlights = useCallback(() => {
    highlightsRef.current.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) {
        const parent = el.parentNode;
        while (el.firstChild) parent?.insertBefore(el.firstChild, el);
        parent?.removeChild(el);
        parent?.normalize();
      }
    });
    highlightsRef.current.clear();
    setHighlightCount(0);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: "smooth" }); setMobileNavOpen(false); setNavPulseId(id); setTimeout(() => setNavPulseId(null), 600); }
  }, []);
  const handlePrint = useCallback(() => { window.print(); }, []);
  const toggleBookmark = useCallback((id: string) => { setBookmarkedSections((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; }); }, []);
  const handleShare = useCallback(() => { navigator.clipboard.writeText(window.location.href).then(() => setShareToast(true)).catch(() => {}); }, []);
  const toggleRowHighlight = useCallback((key: string) => {
    setHighlightedRows((prev) => {
      if (prev.has(key)) { const next = new Set(prev); next.delete(key); return next; }
      if (prev.size >= 3) return prev;
      const next = new Set(prev); next.add(key); return next;
    });
  }, []);

  /* Track last position for bookmark (after 2 sections) */
  const prevSectionRef = useRef<string | null>(null);
  const lastPositionRef = useRef<string | null>(null);

  useEffect(() => {
    const idx = NAV_ITEMS.findIndex((n) => n.id === activeSection);
    if (idx >= 2 && prevSectionRef.current && prevSectionRef.current !== activeSection) {
      lastPositionRef.current = prevSectionRef.current;
      setLastPosition(prevSectionRef.current);
    }
    prevSectionRef.current = activeSection;
  });

  /* FAB auto-collapse timer */
  const toggleFab = useCallback(() => {
    setFabOpen((prev) => {
      if (!prev) {
        if (fabCollapseTimer.current) clearTimeout(fabCollapseTimer.current);
        fabCollapseTimer.current = setTimeout(() => setFabOpen(false), 3000);
      } else {
        if (fabCollapseTimer.current) clearTimeout(fabCollapseTimer.current);
      }
      return !prev;
    });
  }, []);

  /* Navigate sections with keyboard */
  const goToPrevSection = useCallback(() => {
    const idx = NAV_ITEMS.findIndex((n) => n.id === activeSection);
    if (idx > 0) scrollToSection(NAV_ITEMS[idx - 1].id);
  }, [activeSection, scrollToSection]);

  const goToNextSection = useCallback(() => {
    const idx = NAV_ITEMS.findIndex((n) => n.id === activeSection);
    if (idx < NAV_ITEMS.length - 1) scrollToSection(NAV_ITEMS[idx + 1].id);
  }, [activeSection, scrollToSection]);

  /* Font size controls */
  const FONT_SIZES = [85, 90, 95, 100, 110, 120];

  const activeIdx = NAV_ITEMS.findIndex((n) => n.id === activeSection);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* ── PROGRESS BAR ── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-transparent no-print">
        <div className="h-full bg-gradient-to-r from-[#002D72] via-[#0078AA] to-[#00B4D8] transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Reading progress" />
      </div>

      {/* ── PRINT HEADER ── */}
      <div className="print-header">
        <img src="/nuffield-logo.png" alt="Nuffield Health" className="h-7 w-auto" />
        <div>
          <p className="print-title">Nuffield Health — Decade Review &amp; Outlook to 2030</p>
          <p className="print-subtitle">Independent Analytical Report · Data to July 2026 · 21 sources</p>
        </div>
      </div>

      {/* ── HEADER ── */}
      <header className={`fixed top-1 left-0 right-0 z-50 transition-all duration-300 no-print ${scrolled ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-800" : "bg-white dark:bg-gray-950"}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/nuffield-logo.png" alt="Nuffield Health" className="h-8 w-auto dark:brightness-0 dark:invert" />
            <div className="hidden sm:block h-6 w-px bg-gray-300 dark:bg-gray-700" />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#002D72] dark:text-[#4DA3D4] tracking-wide uppercase">Decade Review &amp; Outlook to 2030</p>
              <p className="text-[10px] text-[#6E7682] dark:text-gray-500">Independent Analytical Report</p>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Badge variant="outline" className="hidden lg:inline-flex text-[10px] font-medium text-[#6E7682] dark:text-gray-400 border-[#6E7682]/30 dark:border-gray-700">Data to July 2026</Badge>
            <TooltipProvider>
              {/* Search button */}
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => { setSearchOpen(true); setSearchKey((k) => k + 1); }} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800">
                  <Search className="h-4 w-4" />
                </Button>
              </TooltipTrigger><TooltipContent><p>Search report <span className="kbd ml-1">⌘K</span></p></TooltipContent></Tooltip>
              {/* Font size controls */}
              <Tooltip><TooltipTrigger asChild>
                <div className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-1 py-0.5 gap-0.5">
                  <button onClick={() => setFontSize((p) => Math.max(85, p - 5))} className={`p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${fontSize <= 85 ? "opacity-30 cursor-not-allowed" : "text-[#6E7682] dark:text-gray-400"}`} disabled={fontSize <= 85} aria-label="Decrease font size"><Minus className="h-3 w-3" /></button>
                  <button onClick={() => setFontSize(100)} className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold transition-colors min-w-[28px] text-center ${fontSize === 100 ? "text-[#002D72] dark:text-[#4DA3D4]" : "text-[#6E7682] dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"}`} aria-label="Reset font size">A</button>
                  <button onClick={() => setFontSize((p) => Math.min(120, p + 5))} className={`p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${fontSize >= 120 ? "opacity-30 cursor-not-allowed" : "text-[#6E7682] dark:text-gray-400"}`} disabled={fontSize >= 120} aria-label="Increase font size"><Plus className="h-3 w-3" /></button>
                </div>
              </TooltipTrigger><TooltipContent><p>Text size: {fontSize}%</p></TooltipContent></Tooltip>
              {/* Reading mode toggle */}
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setReadingMode((m) => m === "comfortable" ? "compact" : "comfortable")} className="hidden lg:inline-flex h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800" aria-label="Toggle reading mode">
                  {readingMode === "compact" ? <Type className="h-4 w-4" /> : <Layout className="h-4 w-4" />}
                </Button>
              </TooltipTrigger><TooltipContent><p>{readingMode === "compact" ? "Compact mode" : "Comfortable mode"}</p></TooltipContent></Tooltip>
              {/* Highlight toggle */}
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => { if (highlightCount > 0 && highlightMode) { clearHighlights(); setHighlightMode(false); } else { setHighlightMode((m) => !m); } }} className={`hidden lg:inline-flex h-8 w-8 transition-colors ${highlightMode ? "text-[#C49628] bg-[#C49628]/10 hover:bg-[#C49628]/20" : "text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800"}`} aria-label="Highlight text">
                  <Highlighter className="h-4 w-4" />
                </Button>
              </TooltipTrigger><TooltipContent><p>{highlightCount > 0 && highlightMode ? `${highlightCount} highlights — click to clear` : highlightMode ? "Highlight mode ON — select text" : "Highlight text"}</p></TooltipContent></Tooltip>
              {highlightCount > 0 && !highlightMode && (
                <span className="hidden lg:inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-[#C49628] rounded-full">{highlightCount}</span>
              )}
              {/* Glossary button */}
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setGlossaryOpen(true)} className="hidden lg:inline-flex h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800" aria-label="Glossary">
                  <BookOpen className="h-4 w-4" />
                </Button>
              </TooltipTrigger><TooltipContent><p>Glossary <span className="kbd ml-1">G</span></p></TooltipContent></Tooltip>
              {/* Section nav buttons */}
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={goToPrevSection} disabled={activeIdx <= 0} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800 disabled:opacity-30">
                  <ChevronUp className="h-4 w-4" />
                </Button>
              </TooltipTrigger><TooltipContent><p>Previous section</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={goToNextSection} disabled={activeIdx >= NAV_ITEMS.length - 1} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800 disabled:opacity-30">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </TooltipTrigger><TooltipContent><p>Next section</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={handleShare} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800"><Share2 className="h-4 w-4" /></Button></TooltipTrigger><TooltipContent><p>Share report</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800">{darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</Button></TooltipTrigger><TooltipContent><p>{darkMode ? "Light mode" : "Dark mode"}</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={handlePrint} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800"><Printer className="h-4 w-4" /></Button></TooltipTrigger><TooltipContent><p>Print report</p></TooltipContent></Tooltip>
            </TooltipProvider>
            <Button variant="ghost" size="icon" className="md:hidden h-8 w-8" onClick={() => setMobileNavOpen(!mobileNavOpen)}>{mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</Button>
          </div>
        </div>
      </header>

      {/* ── SEARCH OVERLAY ── */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} searchKey={searchKey} />

      {/* ── GLOSSARY PANEL ── */}
      {glossaryOpen && <div className="glossary-overlay no-print" onClick={() => { setGlossaryOpen(false); setGlossarySearch(""); }} />}
      {glossaryOpen && (
        <div className="glossary-panel no-print">
          <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#002D72] dark:text-[#4DA3D4]" />
              <span className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4]">Glossary</span>
              <span className="text-[10px] text-[#6E7682] dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded font-medium">{filteredGlossary.length}</span>
            </div>
            <button onClick={() => { setGlossaryOpen(false); setGlossarySearch(""); }} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Close glossary"><X className="h-4 w-4 text-gray-500" /></button>
          </div>
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800/50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#6E7682] dark:text-gray-500" />
              <input type="text" value={glossarySearch} onChange={(e) => setGlossarySearch(e.target.value)} placeholder="Filter terms…" className="glossary-search-input" autoFocus />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {filteredGlossary.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-[#6E7682] dark:text-gray-500">No terms match &ldquo;{glossarySearch}&rdquo;</div>
            )}
            {filteredGlossary.map((item) => (
              <div key={item.term} className="glossary-item">
                <p className="glossary-term-name">{item.term}</p>
                <p className="glossary-term-def">{item.def}</p>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800/50 text-[10px] text-[#6E7682] dark:text-gray-500 text-center">
            Press <span className="kbd">Esc</span> to close
          </div>
        </div>
      )}

      {/* ── MOBILE NAV OVERLAY ── */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 mobile-nav-overlay md:hidden no-print animate-fade-in" onClick={() => setMobileNavOpen(false)}>
          <div className="absolute right-0 top-16 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-xl border-l border-gray-200 dark:border-gray-800 overflow-y-auto animate-slide-in-left" onClick={(e) => e.stopPropagation()}>
            <nav className="py-4">
              {NAV_ITEMS.map((item) => (
                <button key={item.id} onClick={() => scrollToSection(item.id)} className={`w-full text-left px-5 py-3 text-sm flex items-center gap-3 transition-colors ${activeSection === item.id ? "bg-[#E9F1F7] dark:bg-gray-800 text-[#002D72] dark:text-[#4DA3D4] font-semibold border-l-4 border-[#002D72]" : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 border-l-4 border-transparent"}`}>
                  <item.icon className="h-4 w-4 flex-shrink-0" />{item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* ── MOBILE FLOATING DOTS NAV ── */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden no-print">
        <div className="flex items-center gap-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg border border-gray-200 dark:border-gray-800">
          {NAV_ITEMS.map((item, i) => (
            <button key={item.id} onClick={() => scrollToSection(item.id)} className={`w-3 h-3 rounded-full transition-all duration-200 ${activeIdx === i ? "bg-[#002D72] dark:bg-[#4DA3D4] scale-125" : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400"}`} aria-label={item.shortLabel} title={item.label} />
          ))}
        </div>
      </div>

      {/* ── BODY LAYOUT ── */}
      <div className="flex-1 flex pt-[68px]">
        {/* ── SIDEBAR ── */}
        <aside className="hidden lg:block w-64 flex-shrink-0 no-print">
          <div className="sidebar-panel sticky top-[68px] h-[calc(100vh-68px)] overflow-y-auto custom-scrollbar py-6 px-4">
            <div className="mb-5">
              <div className="flex items-center justify-between text-[10px] font-medium text-[#6E7682] dark:text-gray-500 mb-1.5">
                <span>Reading Progress</span><span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#002D72] to-[#0078AA] rounded-full transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[10px] text-[#6E7682] dark:text-gray-500 mt-1.5 flex items-center gap-1"><Clock className="h-3 w-3" />~{estimatedReadTime} min <span className="text-[#6E7682]/60">·</span> <span className="text-[#0078AA] dark:text-[#0099CC] font-medium">~{remainingMinutes} min remaining</span></p>
            </div>
            <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase mb-4 px-3">Contents</p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item, i) => {
                const bm = bookmarkedSections.has(item.id);
                const isActive = activeSection === item.id;
                return (
                  <div key={item.id} className="flex items-center group">
                    <button onClick={() => scrollToSection(item.id)} className={`flex-1 text-left px-3 py-2.5 text-[13px] rounded-md flex items-center gap-3 transition-all duration-200 ${isActive ? "nav-link-active bg-[#E9F1F7] dark:bg-gray-800 font-semibold border-l-4 border-[#002D72]" : "text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-gray-50 dark:hover:bg-gray-800/50 border-l-4 border-transparent"} ${navPulseId === item.id ? "nav-pulse" : ""}`}>
                      <item.icon className={`h-3.5 w-3.5 flex-shrink-0 ${isActive ? "text-[#002D72] dark:text-[#4DA3D4]" : ""}`} /><span>{item.label}</span>
                    </button>
                    <div className={`section-complete-dot ${completedSections.has(item.id) ? "visible" : ""}`} />
                    <button onClick={() => toggleBookmark(item.id)} className={`p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity ${bm ? "!opacity-100 text-[#C49628]" : "text-gray-400 hover:text-[#C49628]"}`} aria-label={bm ? "Remove bookmark" : "Bookmark section"}>
                      {bm ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                );
              })}
            </nav>
            <Separator className="my-5 bg-gray-200 dark:bg-gray-800" />
            <div className="px-3 space-y-2.5">
              <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Key Facts</p>
              {[{ icon: Hospital, text: "35 hospitals", c: "text-[#002D72] dark:text-[#4DA3D4]" }, { icon: Dumbbell, text: "110 fitness centres", c: "text-[#0078AA] dark:text-[#0099CC]" }, { icon: Users, text: "18,566 employees", c: "text-[#002D72] dark:text-[#4DA3D4]" }, { icon: HeartPulse, text: "Charity no. 205533", c: "text-[#0078AA] dark:text-[#0099CC]" }].map((item) => (
                <div key={item.text} className="flex items-center gap-2"><item.icon className={`h-3 w-3 ${item.c}`} /><span className="text-[11px] text-[#6E7682] dark:text-gray-400">{item.text}</span></div>
              ))}
            </div>
            <Separator className="my-5 bg-gray-200 dark:bg-gray-800" />
            <div className="px-3">
              <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase mb-3">At a Glance</p>
              <div className="grid grid-cols-2 gap-2">
                {[{ l: "Income", v: "£1.48bn", icon: PoundSterling }, { l: "EBITDA", v: "~£123m", icon: Trophy }, { l: "Social Value", v: "£166m", icon: Handshake }, { l: "EBITDA Δ", v: "+33.5%", icon: Gem }].map((k) => (
                  <div key={k.l} className="glance-card rounded-lg p-2.5 text-center">
                    <k.icon className="h-3 w-3 mx-auto mb-1 text-[#0078AA] dark:text-[#0099CC] opacity-60" />
                    <div className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4]">{k.v}</div>
                    <div className="text-[9px] text-[#4B5563] dark:text-gray-500 mt-0.5">{k.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <Separator className="my-5 bg-gray-200 dark:bg-gray-800" />
            {/* Keyboard shortcuts help */}
            <div className="px-3">
              <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase mb-3">Shortcuts</p>
              <div className="sidebar-shortcuts-card space-y-2 text-[10px] text-[#6E7682] dark:text-gray-500">
                <div className="flex items-center justify-between"><span>Search</span><span className="kbd">⌘K</span></div>
                <div className="flex items-center justify-between"><span>Prev / Next</span><div className="flex gap-0.5"><span className="kbd">↑</span><span className="kbd">↓</span></div></div>
                <div className="flex items-center justify-between"><span>Reading mode</span><span className="kbd">Layout</span></div>
              </div>
            </div>
            {lastPosition && (
              <>
                <Separator className="my-5 bg-gray-200 dark:bg-gray-800" />
                <div className="px-3">
                  <div className="last-position-card">
                    <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase mb-2">Last Position</p>
                    <p className="text-xs font-medium text-[#002D72] dark:text-[#4DA3D4]">{NAV_ITEMS.find((n) => n.id === lastPosition)?.label || lastPosition}</p>
                    <button className="last-position-btn" onClick={() => scrollToSection(lastPosition)}>
                      <ArrowRight className="h-3 w-3" /> Resume
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main ref={mainRef} className="flex-1 min-w-0" onMouseUp={handleMainMouseUp}>
          <div className="max-w-[920px] mx-auto px-4 sm:px-8 py-8">

            {/* ══════ COVER ══════ */}
            <section className="mb-16 relative overflow-hidden">
              {/* Animated gradient mesh background */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 cover-dot-pattern" />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#002D72]/[0.03] via-transparent to-[#0078AA]/[0.04] dark:from-[#4DA3D4]/[0.05] dark:via-transparent dark:to-[#0099CC]/[0.06]" />
                <div className="absolute top-[10%] right-[5%] w-64 h-64 rounded-full bg-[#002D72]/[0.06] dark:bg-[#4DA3D4]/[0.06] blur-3xl" style={{ animation: "float 12s ease-in-out infinite" }} />
                <div className="absolute bottom-[15%] left-[3%] w-80 h-80 rounded-full bg-[#0078AA]/[0.05] dark:bg-[#0099CC]/[0.05] blur-3xl" style={{ animation: "floatReverse 15s ease-in-out infinite" }} />
                <div className="absolute top-[40%] left-[60%] w-40 h-40 rounded-full bg-[#C49628]/[0.04] dark:bg-[#C49628]/[0.06] blur-2xl" style={{ animation: "float 10s ease-in-out infinite 3s" }} />
              </div>

              <div className="relative">
                {/* Top separator */}
                <div className="cover-separator">
                  <div className="cover-sep-thin" />
                  <div className="cover-sep-thick" />
                  <div className="cover-sep-diamond" />
                </div>

                {/* Tagline badge */}
                <div className="flex justify-center mb-6">
                  <div className="inline-flex items-center gap-2 bg-[#E9F1F7] dark:bg-[#002D72]/20 rounded-full px-4 py-1.5">
                    <Eye className="h-3.5 w-3.5 text-[#0078AA] dark:text-[#0099CC]" />
                    <span className="text-xs font-semibold text-[#002D72] dark:text-[#4DA3D4] tracking-wide uppercase">Independent Analytical Report</span>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h1 className="cover-title text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">Nuffield Health</h1>
                  <p className="mt-3 text-lg sm:text-xl text-[#0078AA] dark:text-[#0099CC] font-semibold leading-relaxed max-w-2xl mx-auto">A Decade of Performance, Present Challenges<br className="hidden sm:block" /> and the Road to 2030</p>
                </div>

                <div className="cover-separator">
                  <div className="cover-sep-thin" />
                  <div className="cover-sep-thick" />
                  <div className="cover-sep-diamond" />
                </div>

                <div className="text-center space-y-1.5 mb-8">
                  <p className="text-sm text-[#6E7682] dark:text-gray-400">Financial, Operational &amp; Market Review, 2016–2026</p>
                  <p className="text-sm text-[#6E7682] dark:text-gray-400">Prepared for a Chief Commercial Officer–level audience</p>
                  <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-[#6E7682] dark:text-gray-500">
                    <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />July 2026</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />~{estimatedReadTime} min read</span>
                    <span className="flex items-center gap-1"><FileText className="h-3 w-3" />21 sources</span>
                  </div>
                </div>

                <ZoomableFigure src="/charts/cover_revenue_socialvalue_dual.png" alt="Income vs. Social Value, 2016–2025" caption={<><strong>Figure A.</strong> Group income (£m, bars) vs. social value (£m, line), 2016–2025. Social value measurement began in 2020.</>} />

                <p className="text-center text-[11px] text-[#6E7682] dark:text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed">All figures traceable to named public sources (annual reports, Charity Commission, trade press, market research). Data current to July 2026.</p>

                {/* Mobile key facts strip */}
                <div className="lg:hidden mt-6 -mx-4 sm:-mx-8 mobile-facts-strip">
                  {[{ icon: Hospital, text: "35 hospitals", c: "#002D72" }, { icon: Dumbbell, text: "110 fitness centres", c: "#0078AA" }, { icon: Users, text: "18,566 employees", c: "#002D72" }, { icon: HeartPulse, text: "Charity no. 205533", c: "#0078AA" }, { icon: TrendingUp, text: "£1.48bn income", c: "#008250" }, { icon: Activity, text: "+33.5% EBITDA", c: "#008250" }].map((item) => (
                    <div key={item.text} className="mobile-facts-chip">
                      <item.icon className="h-3.5 w-3.5" style={{ color: item.c }} />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ══════ QUICK FACTS BANNER ══════ */}
            {!quickFactsDismissed ? (
              <div className="quick-facts-banner no-print animate-fade-in">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 pl-3">
                    <p className="text-[11px] font-bold text-[#0078AA] dark:text-[#0099CC] uppercase tracking-wider mb-1 flex items-center gap-1.5"><Lightbulb className="h-3.5 w-3.5" /> Did you know?</p>
                    <p className="quick-fact-text text-sm text-gray-800 dark:text-gray-300 leading-relaxed" key={quickFactIdx}>{QUICK_FACTS[quickFactIdx]}</p>
                  </div>
                  <button onClick={() => setQuickFactsDismissed(true)} className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0 mt-0.5" aria-label="Dismiss"><X className="h-4 w-4" /></button>
                </div>
              </div>
            ) : (
              <div className="mb-6 no-print">
                <button className="quick-facts-show-link" onClick={() => setQuickFactsDismissed(false)}><Eye className="h-3.5 w-3.5" /> Show tips</button>
              </div>
            )}

            {/* ══════ EXECUTIVE SUMMARY ══════ */}
            <AnimatedSection id="executive-summary" className="mb-14">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="section-heading mb-0 pb-2 flex-1"><span className="section-num-badge">01</span> Executive Summary</h2>
                <button onClick={() => toggleBookmark("executive-summary")} className={`no-print p-1.5 rounded-md transition-colors ${bookmarkedSections.has("executive-summary") ? "text-[#C49628] bg-[#C49628]/10" : "text-gray-400 hover:text-[#C49628] hover:bg-gray-100 dark:hover:bg-gray-800"}`} aria-label="Bookmark">
                  {bookmarkedSections.has("executive-summary") ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">Nuffield Health enters 2026 as the UK&apos;s largest healthcare charity and its largest charity by income, but with a paradox at its core: <strong>record trading strength</strong> alongside a <strong>persistent accounting deficit</strong>. In 2025 group income reached <span className="key-figure">£1.48bn</span> and adjusted <abbr className="report-abbr" title="Earnings Before Interest, Taxes, Depreciation & Amortization">EBITDA</abbr> hit a record of roughly <span className="key-figure">~£123m</span> (up 33.5%), yet the charity still reported a post-tax deficit of <span className="key-figure" style={{ borderColor: "rgba(190,60,60,0.2)", background: "linear-gradient(135deg, rgba(190,60,60,0.06) 0%, rgba(190,60,60,0.03) 100%)" }}>£58.8m</span> — the bulk of which (approximately £27m) was a non-cash fair-value accounting adjustment, leaving an underlying deficit of about £31.4m, a modest improvement on 2024.</p>

              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-6">Over the decade, income nearly doubled from £840m (2016) to £1.48bn (2025), driven overwhelmingly by the <strong>hospitals division</strong>, which now generates roughly 70% of income and rides record <abbr className="report-abbr" title="National Health Service">NHS</abbr> waiting lists that have pushed patients toward private medical insurance (<abbr className="report-abbr" title="Private Medical Insurance">PMI</abbr>) and self-pay.</p>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
                {[{ v: <AnimatedCounter value={1480} prefix="£" suffix="m" />, raw: "£1.48bn", l: "Group Income (2025)", icon: TrendingUp, variant: "kpi-positive", trend: "up", span: "sm:col-span-2" }, { v: <AnimatedCounter value={123} prefix="~£" suffix="m" />, raw: "~£123m", l: "Adjusted EBITDA (Record)", icon: BarChart3, variant: "", trend: "up" }, { v: <AnimatedCounter value={166} prefix="£" suffix="m" />, raw: "£166m", l: "Social Value Created", icon: HeartPulse, variant: "kpi-positive", trend: "up" }, { v: <span>(£58.8m)</span>, raw: "(£58.8m)", l: "Post-Tax Deficit", icon: TrendingDown, variant: "kpi-negative", trend: "down" }, { v: <span>+33.5%</span>, raw: "+33.5%", l: "EBITDA Growth YoY", icon: Activity, variant: "kpi-positive", trend: "up" }, { v: <AnimatedCounter value={18566} />, raw: "18,566", l: "Avg. Employees", icon: Users, variant: "", trend: "neutral" }].map((kpi) => (
                  <div key={kpi.l} className={`kpi-card group hover:scale-[1.02] transition-transform duration-200 ${kpi.variant} ${kpi.span || ""}`}>
                    <div className="kpi-shine" />
                    <span className={`kpi-trend ${kpi.trend === "up" ? "kpi-trend-up" : kpi.trend === "down" ? "kpi-trend-down" : "kpi-trend-neutral"}`}>{kpi.trend === "up" ? "↑" : kpi.trend === "down" ? "↓" : "–"}</span>
                    <kpi.icon className="h-4 w-4 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="kpi-value">{kpi.v}</div>
                    <div className="kpi-label">{kpi.l}</div>
                  </div>
                ))}
              </div>

              {/* Key Statistics Panel */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[{ icon: Scale, label: "Income Growth (10yr)", value: "+76%", sub: "£840m → £1,480m" }, { icon: TrendingUp, label: "EBITDA Margin", value: "~8.3%", sub: "£123m / £1,480m" }, { icon: Hospital, label: "Hospital Rev Share", value: "~70%", sub: "Of total group income" }, { icon: Users, label: "Fitness Penetration", value: "16.6%", sub: "UK industry record" }].map((s) => (
                  <div key={s.label} className="stat-card bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 rounded-lg p-3.5 text-center hover:border-[#0078AA]/30 dark:hover:border-[#0078AA]/20">
                    <s.icon className="h-4 w-4 mx-auto mb-2 text-[#0078AA] dark:text-[#0099CC]" />
                    <div className="text-lg font-bold text-gray-900 dark:text-gray-100">{s.value}</div>
                    <div className="text-[11px] font-medium text-gray-600 dark:text-gray-400 mt-0.5">{s.label}</div>
                    <div className="text-[10px] text-[#6E7682] dark:text-gray-500 mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Bottom-line callout */}
              <div className="callout-box dark:bg-[#002D72]/10 dark:border-l-[#0078AA]">
                <p className="callout-title dark:text-[#4DA3D4]"><Target className="inline h-4 w-4 mr-1.5 -mt-0.5" />Bottom Line</p>
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">Nuffield Health&apos;s decade has been a hospital-led growth story masking a structural challenge in <strong>Fitness &amp; Wellbeing</strong>: a large, capital-hungry, low-margin estate where evidenced customer complaints about <em>ageing equipment, slow maintenance and above-market pricing</em> threaten retention. The single most valuable strategic asset — a genuinely &ldquo;connected&rdquo; hospital + gym + clinic model no budget competitor can replicate — is under-exploited. The priority to 2030 is to defend fitness pricing power through a funded equipment-refresh cycle and connected-health differentiation, while managing rising NHS-commissioning volatility on the hospital side.</p>
              </div>

              {/* Three things to know */}
              <div className="mt-6">
                <p className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4] mb-3">Three things to know:</p>
                <div className="space-y-3">
                  {[
                    { n: 1, title: "Growth is real but margin-thin.", text: "Record EBITDA (~£123m) coexists with a decade of deficits; cost inflation (energy, National Insurance, wages) keeps eroding the surplus." },
                    { n: 2, title: "Fitness is the soft spot.", text: "The division grew only £12.3m in 2025 versus hospitals' £34.6m, and carries the reputational risk (documented equipment/maintenance complaints)." },
                    { n: 3, title: "The market tailwind is real but shifting.", text: "NHS waiting lists remain ~7.2m; private acute healthcare is a £13.8bn market growing ~7% pa. But self-pay has plateaued and NHS commissioning is tightening." },
                  ].map((item) => (
                    <div key={item.n} className="flex gap-3 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 rounded-xl p-4 hover:shadow-sm transition-shadow">
                      <div className="things-number">{item.n}</div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{item.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-0.5">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trustpilot context */}
              <div className="mt-6">
                <p className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4] mb-3">What members say:</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { stars: "★★★★☆", text: "Good facilities and helpful staff. The gym is well-equipped and the pool area is clean.", type: "Positive" },
                    { stars: "★★★☆☆", text: "Decent gym but equipment is showing its age. Several machines have been out of order for weeks.", type: "Mixed" },
                  ].map((q, i) => (
                    <div key={i} className={`review-card border-l-[3px] ${q.type === "Positive" ? "review-positive border-[#008250] bg-[#008250]/[0.03] dark:bg-[#008250]/[0.06]" : "review-mixed border-[#C49628] bg-[#C49628]/[0.03] dark:bg-[#C49628]/[0.06]"}`}>
                      <p className="review-stars mb-2">{q.stars}</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">&ldquo;{q.text}&rdquo;</p>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-[#6E7682] dark:text-gray-500 mt-2 italic">Illustrative Trustpilot excerpts (4.4/5 aggregate, self-selected sample).</p>
              </div>
            </AnimatedSection>

            {/* ── Section Divider ── */}
            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ CORPORATE CONTEXT ══════ */}
            <AnimatedSection id="corporate-context" className="mb-14">
              <div className="section-alt-bg">
              <h2 className="section-heading"><span className="section-num-badge">02</span> Corporate Context</h2>
              <h3 className="subsection-heading">1.1 Leadership and Recent Structural Moves</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">Nuffield Health is the UK&apos;s largest healthcare charity, operating 35 private hospitals and ~110 fitness &amp; wellbeing centres. Founded in 1957 by Lord Nuffield, it became a charitable company limited by guarantee. The charity has undergone significant structural and leadership changes over the past decade:</p>

              {/* Timeline */}
              <div className="timeline-panel">
                <p className="timeline-panel-label"><Clock className="h-3.5 w-3.5" /> Corporate Timeline</p>
                <div className="space-y-0 ml-1">
                  {[
                    { year: "2016", event: "Acquired 35 Virgin Active gyms, expanding the fitness estate to 110+ centres.", icon: Building2 },
                    { year: "2017–18", event: "Restructuring and onerous-lease charges drove a £23.8m deficit. 31 hospitals, 111 gyms reported.", icon: AlertTriangle },
                    { year: "2020", event: "COVID-19: NHS block-booked the entire hospital estate. Income dropped to £780m.", icon: HeartPulse },
                    { year: "2021", event: "Acquired Aspen Healthcare (6 hospitals). Post-pandemic recovery began; income returned to £996m.", icon: TrendingUp },
                    { year: "2022–24", event: "Energy costs surged £33m to £58.1m. Hospital revenue grew from £826m to £1,030m. Persistent deficits.", icon: Zap },
                    { year: "2025", event: "Record EBITDA ~£123m (+33.5%). Group income £1.48bn. Social value £166m. Deficit £58.8m (largely non-cash).", icon: Trophy },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#002D72] dark:bg-[#4DA3D4] ring-4 ring-[#E9F1F7] dark:ring-gray-900 flex-shrink-0" />
                        {i < 5 && <div className={`w-px h-full min-h-[28px] ${i === 4 ? "timeline-connector-gradient" : "bg-gray-200 dark:bg-gray-800"}`} />}
                      </div>
                      <div className="timeline-item flex-1 -mt-0.5">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="timeline-year-badge"><item.icon className="timeline-year-icon" />{item.year}</span>
                        </div>
                        <span className="text-sm text-gray-800 dark:text-gray-300">{item.event}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="callout-box dark:bg-[#002D72]/10 dark:border-l-[#0078AA]">
                <p className="callout-title dark:text-[#4DA3D4]"><Building2 className="inline h-4 w-4 mr-1.5 -mt-0.5" />Scale</p>
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">Nuffield Health operates in <strong>every UK region</strong>, employs ~18,566 people (2025) and serves over <strong>740,000 fitness members</strong>. Hospital revenue exceeds £1bn and the charity reports &ldquo;100% of hospitals rated Good or Outstanding by CQC&rdquo; (2022 figure).</p>
              </div>
              </div>
            </AnimatedSection>

            {/* ── Section Divider ── */}
            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ TEN-YEAR FINANCIAL PERFORMANCE ══════ */}
            <AnimatedSection id="financial-performance" className="mb-14">
              <div className="flex items-center justify-between mb-1">
                <h2 className="section-heading mb-0 pb-2 flex-1"><span className="section-num-badge">03</span> Ten-Year Financial Performance (2016–2025)</h2>
              </div>
              <h3 className="subsection-heading">2.1 The Headline Trajectory</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-2">The table below shows the headline income, surplus/(deficit), and EBITDA figures for each year. Click column headers to sort.</p>
              {highlightedRows.size === 0 && (
                <p className="text-[11px] text-[#6E7682] dark:text-gray-500 mb-2 flex items-center gap-1.5"><Pin className="h-3 w-3" />Click a row to pin for comparison (max 3)</p>
              )}
              {highlightedRows.size > 0 && (
                <p className="text-[11px] text-[#0078AA] dark:text-[#0099CC] mb-2 flex items-center gap-1.5">{highlightedRows.size}/3 rows pinned <button onClick={() => setHighlightedRows(new Set())} className="ml-2 underline hover:no-underline">Clear all</button></p>
              )}

              <div className="overflow-x-auto mb-3 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[800px]">
                  <thead>
                    <tr>
                      <th className="w-8" />
                      <SortHeader label="YEAR" column="year" sortKey={finSort.sortKey} sortDir={finSort.sortDir} onSort={finSort.toggleSort} />
                      <SortHeader label="INCOME" column="incomeNum" sortKey={finSort.sortKey} sortDir={finSort.sortDir} onSort={finSort.toggleSort} className="num" />
                      <th className="num">SURPLUS/(DEFICIT)</th>
                      <SortHeader label="ADJ. EBITDA" column="ebitda" sortKey={finSort.sortKey} sortDir={finSort.sortDir} onSort={finSort.toggleSort} className="num" />
                      <SortHeader label="SOCIAL VALUE" column="socialValue" sortKey={finSort.sortKey} sortDir={finSort.sortDir} onSort={finSort.toggleSort} className="num" />
                      <th>NOTES</th>
                      <th className="hidden sm:table-cell w-24" />
                    </tr>
                  </thead>
                  <tbody>
                    {finSort.sorted.map((row) => {
                      const pinKey = `fin-${row.year}`;
                      const isPinned = highlightedRows.has(pinKey);
                      return (
                      <tr key={row.year} onClick={() => toggleRowHighlight(pinKey)} className={`cursor-pointer transition-colors duration-200 ${isPinned ? "row-pinned" : ""} ${row.highlight && !isPinned ? "bg-[#F2F4F7] dark:bg-gray-800/40" : ""} ${!isPinned ? "hover:bg-[#E9F1F7]/60 dark:hover:bg-gray-800/60" : ""}`}>
                        <td className="text-center">{isPinned && <span className="pin-icon-cell"><Pin className="h-3 w-3 text-[#0078AA] dark:text-[#0099CC]" /><span className="pin-dot" /></span>}</td>
                        <td className="font-semibold text-[#002D72] dark:text-[#4DA3D4]">{row.year}</td>
                        <td className="num font-medium">
                          <span>£{row.income}m</span>
                          <IncomeBar value={row.incomeNum} max={MAX_INCOME} />
                        </td>
                        <td className={`num ${row.surplus === "n/d" ? "" : row.surplus.startsWith("(") ? "text-deficit" : row.surplus.startsWith("+") ? "text-surplus" : ""}`}>
                          {row.surplus === "n/d" ? "n/d" : row.surplus.startsWith("(") ? `(£${row.surplus.replace(/[()]/g, "")}m)` : row.surplus.startsWith("+") ? `+£${row.surplus.replace(/^\+/, "")}m` : `£${row.surplus}m`}
                        </td>
                        <td className="num">{row.ebitda === "n/d" ? "n/d" : `£${row.ebitda}m`}</td>
                        <td className="num">{row.socialValue === "n/d" ? "n/d" : `£${row.socialValue}m`}</td>
                        <td className="text-xs text-gray-600 dark:text-gray-400">{row.notes}</td>
                        <td className="hidden sm:table-cell">
                          <div className="sparkline-bar sparkline-tooltip bg-gray-100 dark:bg-gray-800" data-sparkline-tip={`£${row.income}m · ${Math.round((row.incomeNum / MAX_INCOME) * 100)}% of max · YoY: ${yoyMap.get(row.year) || "—"}`}>
                            <div className="sparkline-bar-fill" style={{ width: `${Math.round((row.incomeNum / MAX_INCOME) * 100)}%` }} />
                          </div>
                        </td>
                      </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td />
                      <td className="font-semibold">10yr avg / totals</td>
                      <td className="num font-semibold">~£{Math.round(FINANCIAL_TIMELINE.reduce((s, r) => s + r.incomeNum, 0) / FINANCIAL_TIMELINE.length).toLocaleString()}m</td>
                      <td className="num">—</td>
                      <td className="num font-semibold">~£123m <span className="font-normal text-[10px] text-[#6E7682] dark:text-gray-500">(max)</span></td>
                      <td className="num font-semibold">£{FINANCIAL_TIMELINE.filter((r) => r.socialValue !== "n/d").reduce((s, r) => s + parseFloat(r.socialValue), 0).toFixed(1)}m <span className="font-normal text-[10px] text-[#6E7682] dark:text-gray-500">(total)</span></td>
                      <td className="italic text-[10px] text-[#6E7682] dark:text-gray-500" colSpan={2}>Summary row</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="table-caption-row">
                <p className="text-xs text-[#6E7682] dark:text-gray-500 italic">Table 1. Consolidated financial summary (£m). Click column headers to sort. <ArrowDownUp className="inline h-3 w-3" /> = sortable.</p>
                <CopyTableButton headers={["Year", "Income (£m)", "Surplus/(Deficit) (£m)", "EBITDA (£m)", "Social Value (£m)", "Notes"]} rows={finSort.sorted.map((r) => [r.year, r.income, r.surplus, r.ebitda, r.socialValue, r.notes])} />
              </div>
              <ZoomableFigure src="/charts/revenue_trend_2016_2026.png" alt="Revenue Trend 2016-2025" caption={<><strong>Figure 1.</strong> Group income (£m, bars) with adjusted EBITDA overlay (line, 2022–2025). 2020 bar shaded grey to mark the COVID-19 impact.</>} />
              <ZoomableFigure src="/charts/deficit_vs_ebitda.png" alt="Deficit vs EBITDA" caption={<><strong>Figure 2.</strong> Post-tax surplus/(deficit) (red/green bars) vs. adjusted EBITDA (blue bars, 2022–2025). The visual disconnect between rising EBITDA and persistent headline deficit is the defining financial narrative.</>} />

              <h3 className="subsection-heading">2.2 Divisional Split: Hospitals Carry the Group</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">The pattern is unambiguous: <strong>hospitals drive both the level and the growth of income</strong>, while fitness is a large but slower-growing, lower-margin contributor. Click column headers to sort.</p>

              <div className="overflow-x-auto mb-6 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[700px]">
                  <thead>
                    <tr>
                      <th className="w-8" />
                      <SortHeader label="YEAR" column="year" sortKey={divSort.sortKey} sortDir={divSort.sortDir} onSort={divSort.toggleSort} />
                      <th className="num">HOSPITALS</th>
                      <th className="num">FITNESS/OTHER</th>
                      <th className="num">YOY HOSP.</th>
                      <th className="num">YOY FIT.</th>
                      <th>COMMENT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {divSort.sorted.map((row) => {
                      const pinKey = `div-${row.year}`;
                      const isPinned = highlightedRows.has(pinKey);
                      return (
                      <tr key={row.year} onClick={() => toggleRowHighlight(pinKey)} className={`cursor-pointer transition-colors duration-200 ${isPinned ? "row-pinned" : ""} ${row.highlight && !isPinned ? "bg-[#F2F4F7] dark:bg-gray-800/40" : ""} ${!isPinned ? "hover:bg-[#E9F1F7]/60 dark:hover:bg-gray-800/60" : ""}`}>
                        <td className="text-center">{isPinned && <span className="pin-icon-cell"><Pin className="h-3 w-3 text-[#0078AA] dark:text-[#0099CC]" /><span className="pin-dot" /></span>}</td>
                        <td className="font-semibold text-[#002D72] dark:text-[#4DA3D4]">{row.year}</td>
                        <td className="num font-medium">{row.hospitals.startsWith("+") ? row.hospitals : `£${row.hospitals}m`}</td>
                        <td className="num">{row.fitness === "n/d" ? "n/d" : `£${row.fitness}m`}</td>
                        <td className={`num text-sm ${row.yoyHosp.startsWith("+") ? "text-yoy-positive" : row.yoyHosp.startsWith("−") || row.yoyHosp.startsWith("-") ? "text-yoy-negative" : row.yoyHosp === "—" ? "text-yoy-neutral" : ""}`}>{row.yoyHosp}</td>
                        <td className={`num text-sm ${row.yoyFit === "—" ? "text-yoy-neutral" : row.yoyFit.startsWith("+") ? "text-yoy-positive" : ""}`}>{row.yoyFit}</td>
                        <td className="text-xs text-gray-600 dark:text-gray-400">{row.comment}</td>
                      </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="table-caption-row">
                <p className="text-xs text-[#6E7682] dark:text-gray-500 italic">Table 2. Divisional revenue (£m). 2025 row shows YoY growth rather than absolute revenue.</p>
                <CopyTableButton headers={["Year", "Hospitals", "Fitness/Other", "YoY Hosp.", "YoY Fit.", "Comment"]} rows={divSort.sorted.map((r) => [r.year, r.hospitals, r.fitness, r.yoyHosp, r.yoyFit, r.comment])} />
              </div>
              <ZoomableFigure src="/charts/divisional_revenue_split.png" alt="Divisional Revenue Split" caption={<><strong>Figure 3.</strong> Absolute and percentage divisional revenue split, 2022–2024. Hospitals consistently account for ~71–72% of group income.</>} />

              {/* Chart Thumbnail Gallery Strip */}
              <div className="chart-thumb-strip no-print" role="navigation" aria-label="Chart gallery">
                {CHARTS.map((chart, i) => (
                  <button key={chart.src} className="chart-thumb-item" onClick={() => setChartGalleryOpen(chart.src)} aria-label={`View ${chart.alt}`}>
                    <img src={chart.src} alt="" loading="lazy" />
                    <span className="chart-thumb-label">Fig {String.fromCharCode(65 + i)}</span>
                  </button>
                ))}
              </div>
              {chartGalleryOpen && <ChartModal src={chartGalleryOpen} alt={CHARTS.find((c) => c.src === chartGalleryOpen)?.alt || ""} onClose={() => setChartGalleryOpen(null)} />}
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ KEY ISSUES (COLLAPSIBLE) ══════ */}
            <AnimatedSection id="real-issues" className="mb-14">
              <div className="section-alt-bg">
              <div className="flex items-center justify-between mb-1">
                <h2 className="section-heading mb-0 pb-2 flex-1"><span className="section-num-badge">04</span> The Real Issues — Evidence-Based</h2>
                <TooltipProvider>
                  <Tooltip><TooltipTrigger asChild>
                    <button onClick={() => setIssuesExpanded(!issuesExpanded)} className="no-print flex items-center gap-1.5 text-xs font-semibold text-[#0078AA] dark:text-[#0099CC] hover:underline px-2 py-1 -mr-1 rounded transition-colors">
                      <ChevronsUpDown className="h-3.5 w-3.5" />{issuesExpanded ? "Collapse All" : "Expand All"}
                    </button>
                  </TooltipTrigger><TooltipContent><p>{issuesExpanded ? "Collapse all issues" : "Expand all issues"}</p></TooltipContent></Tooltip>
                </TooltipProvider>
              </div>
              <p className="text-sm text-[#6E7682] dark:text-gray-500 mb-4 flex items-center gap-1.5"><ArrowRight className="h-3.5 w-3.5" /> Click each issue to expand details. Severity badges indicate commercial impact.</p>
              {ISSUES.map((issue) => (
                <CollapsibleSection key={issue.id} title={issue.title} num={issue.num} severity={issue.severity} defaultOpen={issue.severity === "high"} forceOpen={issuesExpanded}>
                  {issue.content}
                </CollapsibleSection>
              ))}
              </div>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ MARKET OUTLOOK ══════ */}
            <AnimatedSection id="market-outlook" className="mb-14">
              <h2 className="section-heading"><span className="section-num-badge">05</span> Market Outlook to 2030</h2>
              <h3 className="subsection-heading">4.1 UK Private Acute Healthcare: Growth Cooling, Mix Shifting</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">LaingBuisson&apos;s 10th-edition <em>Private Acute Healthcare UK Market Report</em> values the total UK market at <span className="key-figure">£13.79bn</span> in 2024, with growth having &ldquo;fallen back to 6.9% in 2024 (4.2% in real terms)&rdquo; after three years of 9.8–13.7% growth. Independent acute hospitals were £7.2bn, clinics £5.73bn, and <abbr className="report-abbr" title="National Health Service">NHS</abbr> Private Patient Units £852m (+13.4% real).</p>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">Critically, <strong>self-pay has plateaued</strong> (growth &lt; 0.1% in 2024) as consumers cut discretionary spend — wider economic uncertainty, not improved <abbr className="report-abbr" title="National Health Service">NHS</abbr> access, is the cause. <abbr className="report-abbr" title="Private Medical Insurance">PMI</abbr> covered 6.5m people in 2024 with £4bn of claims (+13%). One external forecast models the UK private healthcare market growing at <strong>~3.4% CAGR to 2033</strong>; treat as a projection.</p>
              <div className="callout-box dark:bg-[#002D72]/10 dark:border-l-[#0078AA]">
                <p className="callout-title dark:text-[#4DA3D4]"><TrendingUp className="inline h-4 w-4 mr-1.5 -mt-0.5" />Interpretation for Nuffield</p>
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">The demand engine is rotating from self-pay (cooling) toward PMI (resilient) and NHS PPU-style activity (growing). <strong>Payor-mix agility</strong> — not blanket volume growth — is the 2026–2030 winning move.</p>
              </div>

              <h3 className="subsection-heading">4.2 NHS Waiting Lists: High, but Falling</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">The waiting list peaked at <span className="key-figure">7.7m</span> (Sept 2023), fell to 7.29m by end-2025, and by <strong>April 2026 stood at <span className="key-figure">7.22m</span> cases</strong> (~6.11m individual patients). NHS England reports that in March 2026, <strong>65.3% of patients were within the 18-week standard</strong> — &ldquo;the largest year-on-year reduction in 16 years&rdquo; — but still far from the <strong>92% constitutional standard the government has pledged to restore by March 2029</strong>.</p>
              <ZoomableFigure src="/charts/nhs_waitinglist_trajectory.png" alt="NHS Waiting List Trajectory" caption={<><strong>Figure 5.</strong> <abbr className="report-abbr" title="National Health Service">NHS</abbr> England <abbr className="report-abbr" title="Referral-to-Treatment">RTT</abbr> waiting list trajectory (left axis, millions of cases) and % within 18-week standard (right axis). Dashed gold line: 92% constitutional target pledged by March 2029.</>} />

              <h3 className="subsection-heading">4.3 UK Fitness: Record Highs, Value-Led Growth</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">Per Leisure DB&apos;s <em>State of the UK Fitness Industry Report 2025</em>: <strong>7,202 gyms</strong>, <strong>11.3m members</strong> (+5.4%), <strong>16.6% penetration</strong> and market value up over £500m to <strong>£6.5bn</strong> — all-time highs. ukactive&apos;s 2026 report cites penetration reaching 18% and 12.2m members.</p>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Growth is disproportionately <strong>value-led</strong> (PureGym, The Gym Group, JD Gyms own 94% of low-cost clubs), with &ldquo;omni-fitness&rdquo; and wellness/recovery cited as the emerging &ldquo;blue ocean&rdquo; — directly relevant to Nuffield&apos;s connected-health advantage.</p>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ RECOMMENDATIONS ══════ */}
            <AnimatedSection id="recommendations" className="mb-14">
              <h2 className="section-heading"><span className="section-num-badge">06</span> Recommendations (as of July 2026)</h2>

              <h3 className="subsection-heading flex items-center gap-3"><span className="rec-letter-badge">A</span> Commercial / Trading (Hospitals)</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Rebalance payor mix toward PMI and higher-acuity private work</strong> as self-pay cools and NHS commissioning tightens. Benchmark pricing/acuity optimisation against Spire&apos;s margin discipline (17.8% hospitals EBITDA margin).</>, <><strong>Hedge NHS-commissioning volatility.</strong> Assume a Spire-style NHS revenue shock scenario (~25% Q1 dips) in 2026 budgeting; diversify across <abbr className="report-abbr" title="Integrated Care Board">ICB</abbr>s and lean into <abbr className="report-abbr" title="Community Diagnostic Centre">CDC</abbr> and Patient Choice channels where funded.</>, <><strong>Capture displaced waiting-list demand</strong> in the longest-wait specialties (orthopaedics, ophthalmology) where the independent sector already dominates NHS-funded activity.</>].map((text, i) => (
                  <div key={i} className="rec-item flex items-start gap-2.5"><span className="rec-number flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>
              <div className="trigger-box text-xs text-[#6E7682] dark:text-gray-400 border-l-2 border-[#C49628] pl-3 py-1.5 pr-8 bg-[#FDF5E6] dark:bg-[#C49628]/10 rounded-r-md mb-6"><Zap className="inline h-3 w-3 mr-1 text-[#C49628]" /><strong className="text-[#C49628]">Trigger to change course:</strong> if PMI claims growth falls below ~5% or self-pay declines year-on-year for two consecutive quarters, accelerate NHS-funded and corporate/occupational-health channels.</div>

              <h3 className="subsection-heading flex items-center gap-3"><span className="rec-letter-badge">B</span> Fitness &amp; Wellbeing (The Fix-It Priority)</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Fund a systematic, published multi-year equipment-refresh cycle</strong> (target: no cardio/resistance asset beyond ~7 years of commercial life). The Crawley refit is the template — scale it.</>, <><strong>Tighten maintenance SLAs</strong> with transparent local reporting; &ldquo;out-of-order for months&rdquo; is the single most cited churn driver.</>, <><strong>Protect the price premium with proof.</strong> Bundle connected-health value (physiotherapy, GP, health assessments, Joint Pain Programme) into membership tiers so the premium is justified by outcomes, not brand alone.</>, <><strong>Simplify cancellation and be transparent on price rises</strong> to remove a recurring reputational irritant.</>].map((text, i) => (
                  <div key={i} className="rec-item flex items-start gap-2.5"><span className="rec-number flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>
              <div className="trigger-box text-xs text-[#6E7682] dark:text-gray-400 border-l-2 border-[#C49628] pl-3 py-1.5 pr-8 bg-[#FDF5E6] dark:bg-[#C49628]/10 rounded-r-md mb-6"><Zap className="inline h-3 w-3 mr-1 text-[#C49628]" /><strong className="text-[#C49628]">Trigger to change course:</strong> if fitness net member growth or Trustpilot fitness sentiment deteriorates, prioritise capex reallocation from expansion to estate renewal.</div>

              <h3 className="subsection-heading flex items-center gap-3"><span className="rec-letter-badge">C</span> Connected Health &amp; Digital/BI</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Weaponise the connected model</strong> — hospital + gym + clinic + workplace is the one thing PureGym, David Lloyd, Spire or Circle cannot each replicate. Make prevention-to-treatment referral pathways the core brand narrative.</>, <><strong>Extend interoperability</strong> beyond the Bupa booking integration; invest in member/patient data unification and BI maturity to drive retention analytics and payor-mix optimisation.</>].map((text, i) => (
                  <div key={i} className="rec-item flex items-start gap-2.5"><span className="rec-number flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>

              <h3 className="subsection-heading flex items-center gap-3"><span className="rec-letter-badge">D</span> Estate Rationalisation</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Continue disciplined pruning (Merton Abbey, St Bartholomew&apos;s) where sites are sub-scale or strategically misaligned, redeploying capital into estate renewal and connected-health capacity.</p>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print section-divider">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <div className="section-divider-diamond" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ CAVEATS ══════ */}
            <AnimatedSection id="caveats" className="mb-14">
              <h2 className="section-heading"><span className="section-num-badge">07</span> Caveats &amp; Data Notes</h2>
              <div className="caveat-box dark:bg-[#C49628]/5 dark:border-[#C49628]/40 dark:border-l-[#C49628]">
                <div className="space-y-2.5">
                  {[
                    { b: "Derived figures.", t: '2025 adjusted EBITDA is reported as "record ~£123m" (task reference £122.7m); growth was reported as +33.5%. The implied 2024 comparative (~£92m) is derived, not directly stated.' },
                    { b: "CQC ratings.", t: '"100% of hospitals rated Good or Outstanding" is confirmed for 2022. A distinct 2025-dated 100% metric could not be independently re-verified.' },
                    { b: "Trustpilot", t: "(4.4/5) reflects self-selected reviewers and mixes hospital and fitness feedback; complaint-theme charts are illustrative, not a statistically weighted sample." },
                    { b: "Market forecasts", t: "(e.g. ~3.4% CAGR to 2033; ukactive 18% penetration) are third-party projections and subject to revision." },
                    { b: "n/d", t: "in tables = not disclosed / not located in public sources within scope." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2"><Shield className="h-3.5 w-3.5 text-[#C49628] flex-shrink-0 mt-0.5" /><p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed"><strong>{item.b}</strong> {item.t}</p></div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <div className="h-px bg-gradient-to-r from-[#002D72]/20 via-[#0078AA]/20 to-[#002D72]/20 dark:from-[#4DA3D4]/20 dark:via-[#0099CC]/20 dark:to-[#4DA3D4]/20" />

            {/* ══════ SOURCES ══════ */}
            <AnimatedSection id="sources" className="mb-14">
              <h2 className="section-heading"><span className="section-num-badge">08</span> Sources</h2>
              <div className="columns-1 sm:columns-2 gap-x-8">
                <div className="space-y-1.5">
                  {SOURCES.map((s, i) => (
                    <div key={i} className="source-item flex items-start text-xs text-gray-700 dark:text-gray-400 leading-relaxed cursor-default">
                      <span className="source-num">{i + 1}</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer className="report-footer mt-auto">
        <div className="footer-inner max-w-[1440px] mx-auto px-6 sm:px-8 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img src="/nuffield-logo.png" alt="Nuffield Health" className="h-8 w-auto brightness-0 invert opacity-80" />
              <div>
                <p className="text-sm font-semibold text-white/90">Nuffield Health — Decade Review &amp; Outlook to 2030</p>
                <p className="text-xs text-white/50 mt-0.5">Independent Analytical Report</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/50">
              <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 opacity-60" />July 2026</span>
              <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5 opacity-60" />21 sources</span>
              <a href="https://www.nuffieldhealth.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors">nuffieldhealth.com <ExternalLink className="h-3 w-3" /></a>
            </div>
          </div>
          <div className="mt-6 pt-5 border-t border-white/10">
            <p className="text-[10px] text-white/30 leading-relaxed max-w-3xl">This report is an independent analytical work prepared for informational purposes only. It is not affiliated with, endorsed by, or produced by Nuffield Health. All data is sourced from publicly available documents and third-party research. Copyright &copy; {new Date().getFullYear()} Independent Analyst. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ── FAB GROUP ── */}
      {showBackToTop && (
        <div className="fab-group no-print">
          {/* Secondary buttons */}
          <button className={`fab-secondary ${fabOpen ? "visible" : ""}`} style={{ transitionDelay: fabOpen ? "0.05s" : "0s" }} onClick={() => { document.getElementById("sources")?.scrollIntoView({ behavior: "smooth" }); setFabOpen(false); }} aria-label="Scroll to bottom">
            <ArrowDown className="h-4 w-4" />
            <span className="fab-label">Bottom</span>
          </button>
          <button className={`fab-secondary ${fabOpen ? "visible" : ""}`} style={{ transitionDelay: fabOpen ? "0.1s" : "0s" }} onClick={() => { setSearchOpen(true); setSearchKey((k) => k + 1); setFabOpen(false); }} aria-label="Search">
            <Search className="h-4 w-4" />
            <span className="fab-label">Search</span>
          </button>
          <button className={`fab-secondary ${fabOpen ? "visible" : ""}`} style={{ transitionDelay: fabOpen ? "0.15s" : "0s" }} onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setFabOpen(false); }} aria-label="Scroll to top">
            <ArrowUp className="h-4 w-4" />
            <span className="fab-label">Top</span>
          </button>
          {/* Primary button */}
          <button onClick={toggleFab} className="fab-primary w-11 h-11 rounded-full bg-[#002D72] dark:bg-[#0078AA] text-white shadow-lg flex items-center justify-center hover:bg-[#001D4F] dark:hover:bg-[#005F80] transition-all hover:scale-110 active:scale-95" aria-label="Quick jump menu">
            <svg className="progress-ring" width="48" height="48" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              <circle className="progress-ring-circle" cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeDasharray={`${2 * Math.PI * 22}`} strokeDashoffset={`${2 * Math.PI * 22 * (1 - progress / 100)}`} strokeLinecap="round" />
            </svg>
            <ArrowUp className={`h-4 w-4 relative z-10 transition-transform duration-300 ${fabOpen ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}

      <ShareToast show={shareToast} onDone={() => setShareToast(false)} />
    </div>
  );
}