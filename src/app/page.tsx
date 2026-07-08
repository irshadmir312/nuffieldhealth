"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Building2, TrendingUp, TrendingDown, AlertTriangle, Target,
  Menu, X, FileText, ArrowUpRight, BarChart3, Users, HeartPulse,
  Activity, Shield, Lightbulb, Printer, ArrowUp, Hospital,
  Dumbbell, Stethoscope, Briefcase, Moon, Sun, Maximize2,
  Download, Bookmark, BookmarkCheck, ExternalLink, Share2,
  Link2, Check, ChevronRight, Clock, CalendarDays, Scale,
  ArrowRight, Eye, Type, Minus, Plus, RotateCcw, ChevronsUpDown,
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
            <div key={i} className="flex items-start gap-2.5 bg-gray-50 dark:bg-gray-800/40 rounded-lg p-3 border-l-[3px] border-[#BE3C3C]/40">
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
        <ZoomableFigure src="/charts/gym_complaints_breakdown.png" alt="Gym Complaint Breakdown" caption={<><strong>Figure 4.</strong> Complaint themes from Trustpilot reviews of Fitness & Wellbeing centres (illustrative categorisation of a self-selected sample — see report caveats).</>} />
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
        <div className="overflow-x-auto mb-4 -mx-4 sm:mx-0 px-4 sm:px-0">
          <table className="report-table min-w-[500px]">
            <thead><tr><th>Arena</th><th>Key Competitors</th><th>Benchmark</th></tr></thead>
            <tbody>
              {COMPETITOR_DATA.map((row) => (
                <tr key={row.arena} className={`${row.highlight ? "bg-[#F2F4F7] dark:bg-gray-800/40" : ""} hover:bg-[#E9F1F7]/60 dark:hover:bg-gray-800/60 transition-colors`}>
                  <td className="font-semibold text-[#002D72] dark:text-[#4DA3D4]">{row.arena}</td>
                  <td className="text-sm text-gray-700 dark:text-gray-300">{row.competitors}</td>
                  <td className="text-sm text-gray-600 dark:text-gray-400">{row.benchmark}</td>
                </tr>
              ))}
            </tbody>
          </table>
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

/* ─────────── CHART MODAL ─────────── */
function ChartModal({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div className="relative bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 px-5 py-3 flex items-center justify-between rounded-t-xl z-10">
          <p className="text-sm font-semibold text-[#002D72] dark:text-[#4DA3D4]">{alt}</p>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" aria-label="Close"><X className="h-5 w-5 text-gray-500" /></button>
        </div>
        <div className="p-4"><img src={src} alt={alt} className="w-full h-auto" /></div>
        <div className="px-5 pb-4 flex justify-end gap-2">
          <a href={src} download className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0078AA] dark:text-[#0099CC] hover:underline"><Download className="h-3.5 w-3.5" /> Download PNG</a>
        </div>
      </div>
    </div>
  );
}

/* ─────────── ZOOMABLE FIGURE ─────────── */
function ZoomableFigure({ src, alt, caption }: { src: string; alt: string; caption: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (<>
    <div className="figure-container group cursor-pointer" onClick={() => setOpen(true)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") setOpen(true); }}>
      <div className="relative overflow-hidden rounded-md">
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto rounded-md transition-transform duration-300 group-hover:scale-[1.02]" />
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
  const sevColor = severity === "high" ? "bg-[#BE3C3C] text-white" : severity === "medium" ? "bg-[#C49628] text-white" : "bg-[#6E7682] text-white";
  const sevLabel = severity === "high" ? "High" : severity === "medium" ? "Medium" : "Low";
  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden mb-4 transition-colors">
      <button onClick={() => setLocalOpen(!localOpen)} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left">
        <ChevronRight className={`h-4 w-4 text-[#6E7682] dark:text-gray-500 transition-transform duration-200 flex-shrink-0 ${open ? "rotate-90" : ""}`} />
        <span className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4] flex-shrink-0">{num}</span>
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex-1">{title}</span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${sevColor}`}>{sevLabel}</span>
      </button>
      {open && <div className="px-4 pb-4 border-t border-gray-100 dark:border-gray-800">{children}</div>}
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
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => { document.documentElement.classList.toggle("dark", darkMode); }, [darkMode]);
  useEffect(() => { document.documentElement.style.fontSize = `${fontSize}%`; }, [fontSize]);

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
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => { const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: "smooth" }); setMobileNavOpen(false); } }, []);
  const handlePrint = useCallback(() => { window.print(); }, []);
  const toggleBookmark = useCallback((id: string) => { setBookmarkedSections((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; }); }, []);
  const handleShare = useCallback(() => { navigator.clipboard.writeText(window.location.href).then(() => setShareToast(true)).catch(() => {}); }, []);

  /* Font size controls */
  const FONT_SIZES = [85, 90, 95, 100, 110, 120];

  /* Issues expand/collapse all */
  useEffect(() => {
    const ev = () => setIssuesExpanded(true);
    window.addEventListener("expand-issues", ev);
    return () => window.removeEventListener("expand-issues", ev);
  }, []);
  useEffect(() => {
    const ev = () => setIssuesExpanded(false);
    window.addEventListener("collapse-issues", ev);
    return () => window.removeEventListener("collapse-issues", ev);
  }, []);

  const activeIdx = NAV_ITEMS.findIndex((n) => n.id === activeSection);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* ── PROGRESS BAR ── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-transparent no-print">
        <div className="h-full bg-gradient-to-r from-[#002D72] via-[#0078AA] to-[#00B4D8] transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Reading progress" />
      </div>

      {/* ── HEADER ── */}
      <header className={`fixed top-1 left-0 right-0 z-50 transition-all duration-300 no-print ${scrolled ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-800" : "bg-white dark:bg-gray-950"}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/nuffield-logo.png" alt="Nuffield Health" className="h-8 w-auto dark:brightness-0 dark:invert" />
            <div className="hidden sm:block h-6 w-px bg-gray-300 dark:bg-gray-700" />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#002D72] dark:text-[#4DA3D4] tracking-wide uppercase">Decade Review & Outlook to 2030</p>
              <p className="text-[10px] text-[#6E7682] dark:text-gray-500">Independent Analytical Report</p>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Badge variant="outline" className="hidden lg:inline-flex text-[10px] font-medium text-[#6E7682] dark:text-gray-400 border-[#6E7682]/30 dark:border-gray-700">Data to July 2026</Badge>
            <TooltipProvider>
              {/* Font size controls */}
              <Tooltip><TooltipTrigger asChild>
                <div className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-1 py-0.5 gap-0.5">
                  <button onClick={() => setFontSize((p) => Math.max(85, p - 5))} className={`p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${fontSize <= 85 ? "opacity-30 cursor-not-allowed" : "text-[#6E7682] dark:text-gray-400"}`} disabled={fontSize <= 85} aria-label="Decrease font size"><Minus className="h-3 w-3" /></button>
                  <button onClick={() => setFontSize(100)} className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold transition-colors min-w-[28px] text-center ${fontSize === 100 ? "text-[#002D72] dark:text-[#4DA3D4]" : "text-[#6E7682] dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"}`} aria-label="Reset font size">A</button>
                  <button onClick={() => setFontSize((p) => Math.min(120, p + 5))} className={`p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${fontSize >= 120 ? "opacity-30 cursor-not-allowed" : "text-[#6E7682] dark:text-gray-400"}`} disabled={fontSize >= 120} aria-label="Increase font size"><Plus className="h-3 w-3" /></button>
                </div>
              </TooltipTrigger><TooltipContent><p>Text size: {fontSize}%</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={handleShare} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800"><Share2 className="h-4 w-4" /></Button></TooltipTrigger><TooltipContent><p>Share report</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800">{darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</Button></TooltipTrigger><TooltipContent><p>{darkMode ? "Light mode" : "Dark mode"}</p></TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" onClick={handlePrint} className="h-8 w-8 text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-[#E9F1F7] dark:hover:bg-gray-800"><Printer className="h-4 w-4" /></Button></TooltipTrigger><TooltipContent><p>Print report</p></TooltipContent></Tooltip>
            </TooltipProvider>
            <Button variant="ghost" size="icon" className="md:hidden h-8 w-8" onClick={() => setMobileNavOpen(!mobileNavOpen)}>{mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</Button>
          </div>
        </div>
      </header>

      {/* ── MOBILE NAV OVERLAY ── */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden no-print" onClick={() => setMobileNavOpen(false)}>
          <div className="absolute right-0 top-16 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-xl border-l border-gray-200 dark:border-gray-800 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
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
            <button key={item.id} onClick={() => scrollToSection(item.id)} className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${activeIdx === i ? "bg-[#002D72] dark:bg-[#4DA3D4] scale-125" : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400"}`} aria-label={item.shortLabel} title={item.label} />
          ))}
        </div>
      </div>

      {/* ── BODY LAYOUT ── */}
      <div className="flex-1 flex pt-[68px]">
        {/* ── SIDEBAR ── */}
        <aside className="hidden lg:block w-64 flex-shrink-0 no-print">
          <div className="sticky top-[68px] h-[calc(100vh-68px)] overflow-y-auto custom-scrollbar py-6 px-4">
            <div className="mb-5">
              <div className="flex items-center justify-between text-[10px] font-medium text-[#6E7682] dark:text-gray-500 mb-1.5">
                <span>Reading Progress</span><span>{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#002D72] to-[#0078AA] rounded-full transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[10px] text-[#6E7682] dark:text-gray-500 mt-1.5 flex items-center gap-1"><Clock className="h-3 w-3" />~{estimatedReadTime} min read</p>
            </div>
            <p className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase mb-4 px-3">Contents</p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const bm = bookmarkedSections.has(item.id);
                return (
                  <div key={item.id} className="flex items-center group">
                    <button onClick={() => scrollToSection(item.id)} className={`flex-1 text-left px-3 py-2.5 text-[13px] rounded-md flex items-center gap-3 transition-all duration-200 ${activeSection === item.id ? "nav-link-active bg-[#E9F1F7] dark:bg-gray-800 font-semibold border-l-4 border-[#002D72]" : "text-[#6E7682] dark:text-gray-400 hover:text-[#002D72] dark:hover:text-[#4DA3D4] hover:bg-gray-50 dark:hover:bg-gray-800/50 border-l-4 border-transparent"}`}>
                      <item.icon className="h-3.5 w-3.5 flex-shrink-0" /><span>{item.label}</span>
                    </button>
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
                {[{ l: "Income", v: "£1.48bn" }, { l: "EBITDA", v: "~£123m" }, { l: "Social Value", v: "£166m" }, { l: "EBITDA Δ", v: "+33.5%" }].map((k) => (
                  <div key={k.l} className="bg-gray-50 dark:bg-gray-800/50 rounded-md p-2.5 text-center">
                    <div className="text-base font-bold text-[#002D72] dark:text-[#4DA3D4]">{k.v}</div>
                    <div className="text-[9px] text-[#6E7682] dark:text-gray-500 mt-0.5">{k.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main ref={mainRef} className="flex-1 min-w-0">
          <div className="max-w-[920px] mx-auto px-4 sm:px-8 py-8">

            {/* ══════ COVER ══════ */}
            <section className="mb-16 relative overflow-hidden">
              {/* Animated gradient mesh background */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#002D72]/[0.03] via-transparent to-[#0078AA]/[0.04] dark:from-[#4DA3D4]/[0.05] dark:via-transparent dark:to-[#0099CC]/[0.06]" />
                <div className="absolute top-[10%] right-[5%] w-64 h-64 rounded-full bg-[#002D72]/[0.06] dark:bg-[#4DA3D4]/[0.06] blur-3xl" style={{ animation: "float 12s ease-in-out infinite" }} />
                <div className="absolute bottom-[15%] left-[3%] w-80 h-80 rounded-full bg-[#0078AA]/[0.05] dark:bg-[#0099CC]/[0.05] blur-3xl" style={{ animation: "floatReverse 15s ease-in-out infinite" }} />
                <div className="absolute top-[40%] left-[60%] w-40 h-40 rounded-full bg-[#C49628]/[0.04] dark:bg-[#C49628]/[0.06] blur-2xl" style={{ animation: "float 10s ease-in-out infinite 3s" }} />
              </div>

              <div className="relative">
                {/* Top gradient bar */}
                <div className="h-1.5 rounded-full mb-8 bg-gradient-to-r from-[#002D72] via-[#0078AA] to-[#00B4D8]" />

                {/* Tagline badge */}
                <div className="flex justify-center mb-6">
                  <div className="inline-flex items-center gap-2 bg-[#E9F1F7] dark:bg-[#002D72]/20 rounded-full px-4 py-1.5">
                    <Eye className="h-3.5 w-3.5 text-[#0078AA] dark:text-[#0099CC]" />
                    <span className="text-xs font-semibold text-[#002D72] dark:text-[#4DA3D4] tracking-wide uppercase">Independent Analytical Report</span>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h1 className="text-4xl sm:text-5xl font-extrabold text-[#002D72] dark:text-[#4DA3D4] leading-tight tracking-tight">Nuffield Health</h1>
                  <p className="mt-3 text-lg sm:text-xl text-[#0078AA] dark:text-[#0099CC] font-semibold leading-snug max-w-2xl mx-auto">A Decade of Performance, Present Challenges<br className="hidden sm:block" /> and the Road to 2030</p>
                </div>

                <div className="h-1.5 rounded-full mb-8 bg-gradient-to-r from-[#002D72] via-[#0078AA] to-[#00B4D8]" />

                <div className="text-center space-y-1.5 mb-8">
                  <p className="text-sm text-[#6E7682] dark:text-gray-400">Financial, Operational & Market Review, 2016–2026</p>
                  <p className="text-sm text-[#6E7682] dark:text-gray-400">Prepared for a Chief Commercial Officer–level audience</p>
                  <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-[#6E7682] dark:text-gray-500">
                    <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" />July 2026</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />~{estimatedReadTime} min read</span>
                    <span className="flex items-center gap-1"><FileText className="h-3 w-3" />21 sources</span>
                  </div>
                </div>

                <ZoomableFigure src="/charts/cover_revenue_socialvalue_dual.png" alt="Income vs. Social Value, 2016–2025" caption={<><strong>Figure A.</strong> Group income (£m, bars) vs. social value (£m, line), 2016–2025. Social value measurement began in 2020.</>} />

                <p className="text-center text-[11px] text-[#6E7682] dark:text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed">All figures traceable to named public sources (annual reports, Charity Commission, trade press, market research). Data current to July 2026.</p>
              </div>
            </section>

            {/* ══════ EXECUTIVE SUMMARY ══════ */}
            <AnimatedSection id="executive-summary" className="mb-14">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="section-heading mb-0 pb-2 flex-1">Executive Summary</h2>
                <button onClick={() => toggleBookmark("executive-summary")} className={`no-print p-1.5 rounded-md transition-colors ${bookmarkedSections.has("executive-summary") ? "text-[#C49628] bg-[#C49628]/10" : "text-gray-400 hover:text-[#C49628] hover:bg-gray-100 dark:hover:bg-gray-800"}`} aria-label="Bookmark">
                  {bookmarkedSections.has("executive-summary") ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">Nuffield Health enters 2026 as the UK&apos;s largest healthcare charity and its largest charity by income, but with a paradox at its core: <strong>record trading strength</strong> alongside a <strong>persistent accounting deficit</strong>. In 2025 group income reached <strong>£1.48bn</strong> and adjusted EBITDA hit a record of roughly <strong>£123m</strong> (up 33.5%), yet the charity still reported a post-tax deficit of <strong>£58.8m</strong> — the bulk of which (approximately £27m) was a non-cash fair-value accounting adjustment, leaving an underlying deficit of about £31.4m, a modest improvement on 2024.</p>

              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-6">Over the decade, income nearly doubled from £840m (2016) to £1.48bn (2025), driven overwhelmingly by the <strong>hospitals division</strong>, which now generates roughly 70% of income and rides record NHS waiting lists that have pushed patients toward private medical insurance (PMI) and self-pay.</p>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
                {[{ v: "£1.48bn", l: "Group Income (2025)", icon: TrendingUp }, { v: "~£123m", l: "Adjusted EBITDA (Record)", icon: BarChart3 }, { v: "£166m", l: "Social Value Created", icon: HeartPulse }, { v: "(£58.8m)", l: "Post-Tax Deficit", icon: TrendingDown }, { v: "+33.5%", l: "EBITDA Growth YoY", icon: Activity }, { v: "18,566", l: "Avg. Employees", icon: Users }].map((kpi) => (
                  <div key={kpi.l} className="kpi-card group hover:scale-[1.02] transition-transform duration-200">
                    <kpi.icon className="h-4 w-4 mb-1.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="kpi-value">{kpi.v}</div>
                    <div className="kpi-label">{kpi.l}</div>
                  </div>
                ))}
              </div>

              {/* Key Statistics Panel */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[{ icon: Scale, label: "Income Growth (10yr)", value: "+76%", sub: "£840m → £1,480m" }, { icon: TrendingUp, label: "EBITDA Margin", value: "~8.3%", sub: "£123m / £1,480m" }, { icon: Hospital, label: "Hospital Rev Share", value: "~70%", sub: "Of total group income" }, { icon: Users, label: "Fitness Penetration", value: "16.6%", sub: "UK industry record" }].map((s) => (
                  <div key={s.label} className="bg-gray-50 dark:bg-gray-800/40 border border-gray-200 dark:border-gray-800 rounded-lg p-3.5 text-center hover:border-[#0078AA]/30 dark:hover:border-[#0078AA]/20 transition-colors">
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
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">Nuffield Health&apos;s decade has been a hospital-led growth story masking a structural challenge in <strong>Fitness & Wellbeing</strong>: a large, capital-hungry, low-margin estate where evidenced customer complaints about <em>ageing equipment, slow maintenance and above-market pricing</em> threaten retention. The single most valuable strategic asset — a genuinely &ldquo;connected&rdquo; hospital + gym + clinic model no budget competitor can replicate — is under-exploited. The priority to 2030 is to defend fitness pricing power through a funded equipment-refresh cycle and connected-health differentiation, while managing rising NHS-commissioning volatility on the hospital side.</p>
              </div>

              {/* Three things to know */}
              <div className="mt-6">
                <p className="text-sm font-bold text-[#002D72] dark:text-[#4DA3D4] mb-3">Three things to know:</p>
                <div className="space-y-3">
                  {[
                    { n: 1, title: "Growth is real but margin-thin.", text: "Record EBITDA (~£123m) coexists with a decade of deficits; cost inflation (energy, National Insurance, wages) keeps eroding the surplus." },
                    { n: 2, title: "Fitness is the soft spot.", text: "The division grew only £12.3m in 2025 versus hospitals' £34.6m, and carries the reputational risk (documented equipment/maintenance complaints)." },
                    { n: 3, title: "The demand tailwind is cooling and shifting.", text: "Private-acute market growth slowed to 6.9% in 2024; self-pay has plateaued; NHS commissioning of the independent sector is tightening in 2026." },
                  ].map((item) => (
                    <div key={item.n} className="flex gap-3 items-start bg-gray-50 dark:bg-gray-800/40 rounded-lg p-3.5 border border-gray-100 dark:border-gray-800">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#002D72] to-[#0078AA] text-white text-xs font-bold flex items-center justify-center mt-0.5 shadow-sm">{item.n}</span>
                      <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed"><strong>{item.title}</strong> {item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* ── section divider ── */}
            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Corporate Context</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ CORPORATE CONTEXT ══════ */}
            <AnimatedSection id="corporate-context" className="mb-14">
              <h2 className="section-heading">1. Corporate Context</h2>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">Nuffield Health (registered charity no. 205533; company no. 00576970) was founded in 1957 and is constituted as a company limited by guarantee. It receives no shareholder funding or donations; every pound reinvested must be earned through trading. As of 2025 it operates <strong>35 hospitals</strong>, <strong>110 fitness & wellbeing centres</strong>, healthcare clinics and 200+ workplace wellbeing services, employing an average of <strong>18,566</strong> people.</p>

              <h3 className="subsection-heading">1.1 Leadership and Recent Structural Moves</h3>
              <div className="relative ml-4 pl-6 border-l-2 border-[#0078AA]/30 dark:border-[#0078AA]/20 space-y-4 mb-4">
                {[
                  { year: "", text: <><strong>Alex Perry</strong> became group CEO, succeeding <strong>Steve Gray</strong>, who retired in 2024 after nine years. Perry&apos;s total remuneration exceeded £2m in 2025. <strong>Dr Davina Deniszczyc</strong> is charity and medical director.</> },
                  { year: "2021", text: <>Acquired five hospitals from Aspen Healthcare (Parkside, Highgate, The Holly, Cancer Centre London, The Edinburgh Clinic), strengthening the M25 corridor and east-coast Scotland.</> },
                  { year: "2022", text: <>Opened Nuffield Health at St Bartholomew&apos;s, the first independent hospital in the City of London.</> },
                  { year: "Nov 2024", text: <>Closed the Merton Abbey gym, reducing the fitness estate to 110 sites.</> },
                  { year: "Nov 2025", text: <>Ceased operations at St Bartholomew&apos;s and handed back the lease on the £70m facility; the NHS is taking over the site.</> },
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-[#0078AA] border-2 border-white dark:border-gray-950 shadow-sm" />
                    {item.year && <span className="inline-block text-[10px] font-bold text-[#0078AA] dark:text-[#0099CC] bg-[#0078AA]/10 dark:bg-[#0078AA]/20 px-2 py-0.5 rounded-full mb-1">{item.year}</span>}
                    <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Financial Performance</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ FINANCIAL PERFORMANCE ══════ */}
            <AnimatedSection id="financial-performance" className="mb-14">
              <h2 className="section-heading">2. Ten-Year Financial Performance (2016–2025)</h2>
              <h3 className="subsection-heading">2.1 The Headline Trajectory</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">The decade divides into three phases: steady pre-pandemic growth (2016–2019), the COVID shock and rapid rebound (2020–2021), and an inflation-squeezed but revenue-rich expansion (2022–2025).</p>

              {/* Financial Table with inline bars */}
              <div className="overflow-x-auto mb-6 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[780px]">
                  <thead><tr><th>Year</th><th className="num">Income</th><th></th><th className="num">Surplus/(Deficit)</th><th className="num">Adj. EBITDA</th><th className="num">Social Value</th><th>Notes</th></tr></thead>
                  <tbody>
                    {FINANCIAL_TIMELINE.map((row) => (
                      <tr key={row.year} className={`${row.highlight ? "bg-[#F2F4F7] dark:bg-gray-800/40" : ""} hover:bg-[#E9F1F7]/60 dark:hover:bg-gray-800/60 transition-colors`}>
                        <td className="font-semibold text-[#002D72] dark:text-[#4DA3D4]">{row.year}</td>
                        <td className="num font-medium">£{row.income}m</td>
                        <td className="pl-0 pr-1"><IncomeBar value={row.incomeNum} max={MAX_INCOME} /></td>
                        <td className={`num ${row.surplus.startsWith("(") ? "text-deficit" : row.surplus.startsWith("+") ? "text-surplus" : "text-[#6E7682]"}`}>
                          {row.surplus === "n/d" ? "n/d" : row.surplus.startsWith("(") ? `(£${row.surplus.replace(/[()]/g, "")}m)` : row.surplus.startsWith("+") ? `+£${row.surplus.replace(/^\+/, "")}m` : `£${row.surplus}m`}
                        </td>
                        <td className="num">{row.ebitda === "n/d" ? "n/d" : `£${row.ebitda}m`}</td>
                        <td className="num">{row.socialValue === "n/d" ? "n/d" : `£${row.socialValue}m`}</td>
                        <td className="text-xs text-gray-600 dark:text-gray-400 max-w-[160px]">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#6E7682] dark:text-gray-500 mb-6 italic">Table 1. Nuffield Health financial timeline, 2016–2025 (£m unless stated). n/d = not disclosed. Inline bars show relative income scale.</p>

              <div className="callout-box dark:bg-[#002D72]/10 dark:border-l-[#0078AA]">
                <p className="callout-title dark:text-[#4DA3D4]"><TrendingUp className="inline h-4 w-4 mr-1.5 -mt-0.5" />Reading the Deficit</p>
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">The recurring deficit is <em>not</em> a trading failure — adjusted EBITDA rose every year since 2022. The gap is driven by depreciation/amortisation on a large estate, financing costs, and one-off/non-cash items. In 2025 the £58.8m headline deficit included a ~£27m non-cash fair-value adjustment; excluding it, the underlying deficit was ~£31.4m — roughly £5m better than 2024.</p>
              </div>

              <ZoomableFigure src="/charts/revenue_trend_2016_2026.png" alt="Group Income & Adjusted EBITDA, 2016–2025" caption={<><strong>Figure 1.</strong> Group income (£m, bars) with adjusted EBITDA overlay (line, 2022–2025). 2020 bar shaded grey to mark the COVID-19 impact.</>} />
              <ZoomableFigure src="/charts/deficit_vs_ebitda.png" alt="Strong EBITDA, Persistent Headline Deficit" caption={<><strong>Figure 2.</strong> Post-tax surplus/(deficit) (red/green bars) vs. adjusted EBITDA (blue bars, 2022–2025). The visual disconnect between rising EBITDA and persistent headline deficit is the defining financial narrative.</>} />

              <h3 className="subsection-heading">2.2 Divisional Split: Hospitals Carry the Group</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-4">The pattern is unambiguous: <strong>hospitals drive both the level and the growth of income</strong>, while fitness is a large but slower-growing, lower-margin contributor.</p>

              <div className="overflow-x-auto mb-6 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[700px]">
                  <thead><tr><th>Year</th><th className="num">Hospitals</th><th className="num">Fitness/Other</th><th className="num">YoY Hosp.</th><th className="num">YoY Fit.</th><th>Comment</th></tr></thead>
                  <tbody>
                    {DIVISIONAL_DATA.map((row) => (
                      <tr key={row.year} className={`${row.highlight ? "bg-[#F2F4F7] dark:bg-gray-800/40" : ""} hover:bg-[#E9F1F7]/60 dark:hover:bg-gray-800/60 transition-colors`}>
                        <td className="font-semibold text-[#002D72] dark:text-[#4DA3D4]">{row.year}</td>
                        <td className="num font-medium">{row.hospitals.startsWith("+") ? row.hospitals : `£${row.hospitals}m`}</td>
                        <td className="num">{row.fitness === "n/d" ? "n/d" : `£${row.fitness}m`}</td>
                        <td className="num text-sm">{row.yoyHosp}</td>
                        <td className="num text-sm">{row.yoyFit}</td>
                        <td className="text-xs text-gray-600 dark:text-gray-400">{row.comment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#6E7682] dark:text-gray-500 mb-6 italic">Table 2. Divisional revenue (£m). 2025 row shows YoY growth rather than absolute revenue.</p>
              <ZoomableFigure src="/charts/divisional_revenue_split.png" alt="Divisional Revenue Split" caption={<><strong>Figure 3.</strong> Absolute and percentage divisional revenue split, 2022–2024. Hospitals consistently account for ~71–72% of group income.</>} />
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Key Issues</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ KEY ISSUES (COLLAPSIBLE) ══════ */}
            <AnimatedSection id="real-issues" className="mb-14">
              <div className="flex items-center justify-between mb-1">
                <h2 className="section-heading mb-0 pb-2 flex-1">3. The Real Issues — Evidence-Based</h2>
                <TooltipProvider>
                  <Tooltip><TooltipTrigger asChild>
                    <button onClick={() => setIssuesExpanded(!issuesExpanded)} className="no-print flex items-center gap-1.5 text-xs font-semibold text-[#0078AA] dark:text-[#0099CC] hover:underline px-2 py-1 -mr-1 rounded transition-colors">
                      <ChevronsUpDown className="h-3.5 w-3.5" />{issuesExpanded ? "Collapse All" : "Expand All"}
                    </button>
                  </TooltipTrigger><TooltipContent><p>{issuesExpanded ? "Collapse all issues" : "Expand all issues"}</TooltipContent></Tooltip>
                </TooltipProvider>
              </div>
              <p className="text-sm text-[#6E7682] dark:text-gray-500 mb-4 flex items-center gap-1.5"><ArrowRight className="h-3.5 w-3.5" /> Click each issue to expand details. Severity badges indicate commercial impact.</p>
              {ISSUES.map((issue) => (
                <CollapsibleSection key={issue.id} title={issue.title} num={issue.num} severity={issue.severity} defaultOpen={issue.severity === "high"} forceOpen={issuesExpanded}>
                  {issue.content}
                </CollapsibleSection>
              ))}
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Market Outlook</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ MARKET OUTLOOK ══════ */}
            <AnimatedSection id="market-outlook" className="mb-14">
              <h2 className="section-heading">4. Market Outlook to 2030</h2>
              <h3 className="subsection-heading">4.1 UK Private Acute Healthcare: Growth Cooling, Mix Shifting</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">LaingBuisson&apos;s 10th-edition <em>Private Acute Healthcare UK Market Report</em> values the total UK market at <strong>£13.79bn in 2024</strong>, with growth having &ldquo;fallen back to 6.9% in 2024 (4.2% in real terms)&rdquo; after three years of 9.8–13.7% growth. Independent acute hospitals were £7.2bn, clinics £5.73bn, and NHS Private Patient Units £852m (+13.4% real).</p>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">Critically, <strong>self-pay has plateaued</strong> (growth &lt; 0.1% in 2024) as consumers cut discretionary spend — wider economic uncertainty, not improved NHS access, is the cause. PMI covered 6.5m people in 2024 with £4bn of claims (+13%). One external forecast models the UK private healthcare market growing at <strong>~3.4% CAGR to 2033</strong>; treat as a projection.</p>
              <div className="callout-box dark:bg-[#002D72]/10 dark:border-l-[#0078AA]">
                <p className="callout-title dark:text-[#4DA3D4]"><TrendingUp className="inline h-4 w-4 mr-1.5 -mt-0.5" />Interpretation for Nuffield</p>
                <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">The demand engine is rotating from self-pay (cooling) toward PMI (resilient) and NHS PPU-style activity (growing). <strong>Payor-mix agility</strong> — not blanket volume growth — is the 2026–2030 winning move.</p>
              </div>

              <h3 className="subsection-heading">4.2 NHS Waiting Lists: High, but Falling</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">The waiting list peaked at <strong>7.7m (Sept 2023)</strong>, fell to 7.29m by end-2025, and by <strong>April 2026 stood at 7.22m cases</strong> (~6.11m individual patients). NHS England reports that in March 2026, <strong>65.3% of patients were within the 18-week standard</strong> — &ldquo;the largest year-on-year reduction in 16 years&rdquo; — but still far from the <strong>92% constitutional standard the government has pledged to restore by March 2029</strong>.</p>
              <ZoomableFigure src="/charts/nhs_waitinglist_trajectory.png" alt="NHS Waiting List Trajectory" caption={<><strong>Figure 5.</strong> NHS England RTT waiting list trajectory (left axis, millions of cases) and % within 18-week standard (right axis). Dashed gold line: 92% constitutional target pledged by March 2029.</>} />

              <h3 className="subsection-heading">4.3 UK Fitness: Record Highs, Value-Led Growth</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300 mb-3">Per Leisure DB&apos;s <em>State of the UK Fitness Industry Report 2025</em>: <strong>7,202 gyms</strong>, <strong>11.3m members</strong> (+5.4%), <strong>16.6% penetration</strong> and market value up over £500m to <strong>£6.5bn</strong> — all-time highs. ukactive&apos;s 2026 report cites penetration reaching 18% and 12.2m members.</p>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Growth is disproportionately <strong>value-led</strong> (PureGym, The Gym Group, JD Gyms own 94% of low-cost clubs), with &ldquo;omni-fitness&rdquo; and wellness/recovery cited as the emerging &ldquo;blue ocean&rdquo; — directly relevant to Nuffield&apos;s connected-health advantage.</p>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Recommendations</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ RECOMMENDATIONS ══════ */}
            <AnimatedSection id="recommendations" className="mb-14">
              <h2 className="section-heading">5. Recommendations (as of July 2026)</h2>

              <h3 className="subsection-heading">A. Commercial / Trading (Hospitals)</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Rebalance payor mix toward PMI and higher-acuity private work</strong> as self-pay cools and NHS commissioning tightens. Benchmark pricing/acuity optimisation against Spire&apos;s margin discipline (17.8% hospitals EBITDA margin).</>, <><strong>Hedge NHS-commissioning volatility.</strong> Assume a Spire-style NHS revenue shock scenario (~25% Q1 dips) in 2026 budgeting; diversify across ICBs and lean into community diagnostic centre and Patient Choice channels where funded.</>, <><strong>Capture displaced waiting-list demand</strong> in the longest-wait specialties (orthopaedics, ophthalmology) where the independent sector already dominates NHS-funded activity.</>].map((text, i) => (
                  <div key={i} className="flex items-start gap-2.5"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>
              <div className="text-xs text-[#6E7682] dark:text-gray-400 border-l-2 border-[#C49628] pl-3 py-1.5 bg-[#FDF5E6] dark:bg-[#C49628]/10 rounded-r-md mb-6"><strong className="text-[#C49628]">Trigger to change course:</strong> if PMI claims growth falls below ~5% or self-pay declines year-on-year for two consecutive quarters, accelerate NHS-funded and corporate/occupational-health channels.</div>

              <h3 className="subsection-heading">B. Fitness & Wellbeing (The Fix-It Priority)</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Fund a systematic, published multi-year equipment-refresh cycle</strong> (target: no cardio/resistance asset beyond ~7 years of commercial life). The Crawley refit is the template — scale it.</>, <><strong>Tighten maintenance SLAs</strong> with transparent local reporting; &ldquo;out-of-order for months&rdquo; is the single most cited churn driver.</>, <><strong>Protect the price premium with proof.</strong> Bundle connected-health value (physiotherapy, GP, health assessments, Joint Pain Programme) into membership tiers so the premium is justified by outcomes, not brand alone.</>, <><strong>Simplify cancellation and be transparent on price rises</strong> to remove a recurring reputational irritant.</>].map((text, i) => (
                  <div key={i} className="flex items-start gap-2.5"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>
              <div className="text-xs text-[#6E7682] dark:text-gray-400 border-l-2 border-[#C49628] pl-3 py-1.5 bg-[#FDF5E6] dark:bg-[#C49628]/10 rounded-r-md mb-6"><strong className="text-[#C49628]">Trigger to change course:</strong> if fitness net member growth or Trustpilot fitness sentiment deteriorates, prioritise capex reallocation from expansion to estate renewal.</div>

              <h3 className="subsection-heading">C. Connected Health & Digital/BI</h3>
              <div className="space-y-2.5 mb-3 ml-2">
                {[<><strong>Weaponise the connected model</strong> — hospital + gym + clinic + workplace is the one thing PureGym, David Lloyd, Spire or Circle cannot each replicate. Make prevention-to-treatment referral pathways the core brand narrative.</>, <><strong>Extend interoperability</strong> beyond the Bupa booking integration; invest in member/patient data unification and BI maturity to drive retention analytics and payor-mix optimisation.</>].map((text, i) => (
                  <div key={i} className="flex items-start gap-2.5"><span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span><p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">{text}</p></div>
                ))}
              </div>

              <h3 className="subsection-heading">D. Estate Rationalisation</h3>
              <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-300">Continue disciplined pruning (Merton Abbey, St Bartholomew&apos;s) where sites are sub-scale or strategically misaligned, redeploying capital into estate renewal and connected-health capacity.</p>
            </AnimatedSection>

            <div className="flex items-center gap-4 my-10 no-print">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
              <span className="text-[10px] font-semibold text-[#6E7682] dark:text-gray-500 tracking-widest uppercase">Caveats & Sources</span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#002D72]/15 to-transparent dark:via-[#4DA3D4]/15" />
            </div>

            {/* ══════ CAVEATS ══════ */}
            <AnimatedSection id="caveats" className="mb-14">
              <h2 className="section-heading">6. Caveats & Data Notes</h2>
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
              <h2 className="section-heading">Sources</h2>
              <div className="columns-1 sm:columns-2 gap-6">
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-gray-700 dark:text-gray-400 leading-relaxed">
                  {SOURCES.map((s, i) => (<li key={i} className="break-inside-avoid hover:text-[#002D72] dark:hover:text-[#4DA3D4] transition-colors cursor-default">{s}</li>))}
                </ol>
              </div>
            </AnimatedSection>
          </div>
        </main>
      </div>

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between text-[11px] text-[#6E7682] dark:text-gray-500">
          <span>Nuffield Health — Decade Review & Outlook to 2030</span>
          <div className="flex items-center gap-3">
            <span>Independent Analytical Report · Data to July 2026</span>
            <a href="https://www.nuffieldhealth.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#0078AA] dark:hover:text-[#0099CC] transition-colors">nuffieldhealth.com <ExternalLink className="h-2.5 w-2.5" /></a>
          </div>
        </div>
      </footer>

      {/* ── BACK TO TOP ── */}
      {showBackToTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="no-print fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-[#002D72] dark:bg-[#0078AA] text-white shadow-lg flex items-center justify-center hover:bg-[#001D4F] dark:hover:bg-[#005F80] transition-colors hover:scale-110 active:scale-95" aria-label="Back to top">
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <ShareToast show={shareToast} onDone={() => setShareToast(false)} />
    </div>
  );
}