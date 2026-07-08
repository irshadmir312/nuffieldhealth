"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Building2,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  ChevronDown,
  Menu,
  X,
  FileText,
  ArrowUpRight,
  BarChart3,
  Users,
  HeartPulse,
  Activity,
  Shield,
  Lightbulb,
  Printer,
  ArrowUp,
  Hospital,
  Dumbbell,
  Stethoscope,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/* ─────────── NAVIGATION ITEMS ─────────── */
const NAV_ITEMS = [
  { id: "executive-summary", label: "Executive Summary", icon: FileText },
  { id: "corporate-context", label: "Corporate Context", icon: Building2 },
  {
    id: "financial-performance",
    label: "Ten-Year Financials",
    icon: BarChart3,
  },
  { id: "real-issues", label: "Key Issues", icon: AlertTriangle },
  { id: "market-outlook", label: "Market Outlook", icon: Target },
  { id: "recommendations", label: "Recommendations", icon: Lightbulb },
  { id: "caveats", label: "Caveats & Notes", icon: Shield },
  { id: "sources", label: "Sources", icon: FileText },
];

/* ─────────── FINANCIAL DATA ─────────── */
const FINANCIAL_TIMELINE = [
  {
    year: 2016,
    income: "840.0",
    surplus: "+2.6",
    ebitda: "n/d",
    socialValue: "n/d",
    notes: "Acquired 35 Virgin Active gyms",
    highlight: false,
  },
  {
    year: 2017,
    income: "909.0",
    surplus: "(23.8)",
    ebitda: "n/d",
    socialValue: "n/d",
    notes: "Restructuring; onerous-lease charges",
    highlight: true,
  },
  {
    year: 2018,
    income: "945.8",
    surplus: "n/d",
    ebitda: "n/d",
    socialValue: "n/d",
    notes: "31 hospitals, 111 gyms",
    highlight: false,
  },
  {
    year: 2019,
    income: "993.3",
    surplus: "n/d",
    ebitda: "n/d",
    socialValue: "n/d",
    notes: "Pre-pandemic peak",
    highlight: true,
  },
  {
    year: 2020,
    income: "779.9",
    surplus: "n/d",
    ebitda: "n/d",
    socialValue: "2.6",
    notes: "COVID; NHS block-booked estate",
    highlight: false,
  },
  {
    year: 2021,
    income: "995.6",
    surplus: "(32.8)",
    ebitda: "n/d",
    socialValue: "18.0",
    notes: "Aspen acquisition; recovery",
    highlight: true,
  },
  {
    year: 2022,
    income: "1,240",
    surplus: "(62.6)",
    ebitda: "70.4",
    socialValue: "72.0",
    notes: "Energy costs +£33m to £58.1m",
    highlight: false,
  },
  {
    year: 2023,
    income: "1,358",
    surplus: "(64.0)",
    ebitda: "78.4",
    socialValue: "100.0",
    notes: "Hospital demand surge",
    highlight: true,
  },
  {
    year: 2024,
    income: "1,453",
    surplus: "(36.4)",
    ebitda: "~92",
    socialValue: "126.0",
    notes: "Hospital rev. £1,030.4m",
    highlight: false,
  },
  {
    year: 2025,
    income: "1,480",
    surplus: "(58.8)",
    ebitda: "~123",
    socialValue: "166.0",
    notes: "Record EBITDA; non-cash adj.",
    highlight: true,
  },
];

const DIVISIONAL_DATA = [
  {
    year: 2020,
    hospitals: "557.2",
    fitness: "n/d",
    yoyHosp: "—",
    yoyFit: "—",
    comment: "COVID trough",
    highlight: false,
  },
  {
    year: 2021,
    hospitals: "715.7",
    fitness: "n/d",
    yoyHosp: "+£158.5m",
    yoyFit: "—",
    comment: "Rebound",
    highlight: true,
  },
  {
    year: 2022,
    hospitals: "826.0",
    fitness: "342.0",
    yoyHosp: "+£110m",
    yoyFit: "+£100m+",
    comment: "Gym members +10% to 365k",
    highlight: false,
  },
  {
    year: 2023,
    hospitals: "967.4",
    fitness: "365.6",
    yoyHosp: "+£141m",
    yoyFit: "+£24m",
    comment: "Diagnostics +10.3%",
    highlight: true,
  },
  {
    year: 2024,
    hospitals: "1,030.4",
    fitness: "397.6",
    yoyHosp: "+£63m",
    yoyFit: "+£32m",
    comment: "PMI & NHS growth",
    highlight: false,
  },
  {
    year: 2025,
    hospitals: "+£34.6m",
    fitness: "+£12.3m",
    yoyHosp: "+3.3%",
    yoyFit: "+3.7%",
    comment: "302k+ inpatient services",
    highlight: true,
  },
];

const COMPETITOR_DATA = [
  {
    arena: "Private hospitals",
    competitors: "Spire, Circle Health, Ramsay UK, HCA, Bupa (Cromwell)",
    benchmark: "Spire 2025: £1.58bn rev.",
    highlight: false,
  },
  {
    arena: "Fitness (premium)",
    competitors: "David Lloyd, Virgin Active, Bannatyne",
    benchmark: "Record sector highs 2025",
    highlight: true,
  },
  {
    arena: "Fitness (value)",
    competitors: "PureGym, The Gym Group, JD Gyms",
    benchmark: "PureGym +43 sites (yr to Mar 2025)",
    highlight: false,
  },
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

/* ─────────── MAIN COMPONENT ─────────── */
export default function ReportPage() {
  const [activeSection, setActiveSection] = useState("executive-summary");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  /* Scroll spy */
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
      setScrolled(window.scrollY > 10);

      const sections = NAV_ITEMS.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      const current = sections.find((s) => {
        if (!s.el) return false;
        const rect = s.el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom > 100;
      });

      if (current) {
        setActiveSection(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileNavOpen(false);
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ══════════ TOP HEADER BAR ══════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200"
            : "bg-white"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <img
              src="/nuffield-logo.png"
              alt="Nuffield Health"
              className="h-8 w-auto"
            />
            <div className="hidden sm:block h-6 w-px bg-gray-300" />
            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#002D72] tracking-wide uppercase">
                Decade Review & Outlook to 2030
              </p>
              <p className="text-[10px] text-[#6E7682]">
                Independent Analytical Report
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 no-print">
            <Badge
              variant="outline"
              className="hidden md:inline-flex text-[10px] font-medium text-[#6E7682] border-[#6E7682]/30"
            >
              Data to July 2026
            </Badge>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handlePrint}
                    className="h-8 w-8 text-[#6E7682] hover:text-[#002D72] hover:bg-[#E9F1F7]"
                  >
                    <Printer className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Print report</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-8 w-8"
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* ══════════ MOBILE NAV OVERLAY ══════════ */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden no-print">
          <div className="absolute right-0 top-16 bottom-0 w-72 bg-white shadow-xl border-l border-gray-200 overflow-y-auto">
            <nav className="py-4">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-5 py-3 text-sm flex items-center gap-3 transition-colors ${
                    activeSection === item.id
                      ? "bg-[#E9F1F7] text-[#002D72] font-semibold border-l-4 border-[#002D72]"
                      : "text-gray-600 hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* ══════════ BODY LAYOUT ══════════ */}
      <div className="flex-1 flex pt-16">
        {/* ── SIDEBAR NAV (desktop) ── */}
        <aside className="hidden md:block w-64 flex-shrink-0 no-print">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto custom-scrollbar py-6 px-4">
            <p className="text-[10px] font-semibold text-[#6E7682] tracking-widest uppercase mb-4 px-3">
              Contents
            </p>
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2.5 text-[13px] rounded-md flex items-center gap-3 transition-all duration-200 ${
                    activeSection === item.id
                      ? "nav-link-active bg-[#E9F1F7] font-semibold border-l-4 border-[#002D72]"
                      : "text-[#6E7682] hover:text-[#002D72] hover:bg-gray-50 border-l-4 border-transparent"
                  }`}
                >
                  <item.icon className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            <Separator className="my-5 bg-gray-200" />
            <div className="px-3 space-y-2">
              <p className="text-[10px] font-semibold text-[#6E7682] tracking-widest uppercase">
                Quick Facts
              </p>
              <div className="space-y-1.5 text-[11px] text-[#6E7682]">
                <div className="flex items-center gap-2">
                  <Hospital className="h-3 w-3 text-[#002D72]" />
                  <span>35 hospitals</span>
                </div>
                <div className="flex items-center gap-2">
                  <Dumbbell className="h-3 w-3 text-[#0078AA]" />
                  <span>110 fitness centres</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 text-[#002D72]" />
                  <span>18,566 employees</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartPulse className="h-3 w-3 text-[#0078AA]" />
                  <span>Charity no. 205533</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main ref={mainRef} className="flex-1 min-w-0">
          <div className="max-w-[920px] mx-auto px-4 sm:px-8 py-8">
            {/* ══════════════════════════════════════════
                COVER / HERO SECTION
            ══════════════════════════════════════════ */}
            <section className="mb-16">
              {/* Decorative top bar */}
              <div className="h-1.5 bg-[#002D72] rounded-full mb-8" />

              <div className="text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#002D72] leading-tight tracking-tight">
                  Nuffield Health
                </h1>
                <p className="mt-3 text-lg sm:text-xl text-[#0078AA] font-semibold leading-snug max-w-2xl mx-auto">
                  A Decade of Performance, Present Challenges
                  <br className="hidden sm:block" /> and the Road to 2030
                </p>
              </div>

              <div className="h-1.5 bg-[#002D72] rounded-full mb-8" />

              {/* Meta info */}
              <div className="text-center space-y-1.5 mb-8">
                <p className="text-sm font-semibold text-[#6E7682] tracking-wide uppercase">
                  Independent Analytical Report
                </p>
                <p className="text-sm text-[#6E7682]">
                  Financial, Operational & Market Review, 2016–2026
                </p>
                <p className="text-sm text-[#6E7682]">
                  Prepared for a Chief Commercial Officer–level audience
                </p>
              </div>

              {/* Cover chart */}
              <div className="figure-container">
                <img
                  src="/charts/cover_revenue_socialvalue_dual.png"
                  alt="Income vs. Social Value, 2016–2025"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure A.</strong> Group income (£m, bars) vs.
                  social value (£m, line), 2016–2025. Social value measurement
                  began in 2020.
                </p>
              </div>

              <p className="text-center text-[11px] text-[#6E7682] mt-6 max-w-2xl mx-auto leading-relaxed">
                All figures traceable to named public sources (annual reports,
                Charity Commission, trade press, market research). Data current
                to July 2026.
              </p>
              <p className="text-center text-[11px] text-[#6E7682] font-medium mt-1">
                July 2026
              </p>
            </section>

            {/* ══════════════════════════════════════════
                EXECUTIVE SUMMARY
            ══════════════════════════════════════════ */}
            <section id="executive-summary" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">Executive Summary</h2>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                Nuffield Health enters 2026 as the UK&apos;s largest healthcare
                charity and its largest charity by income, but with a paradox at
                its core: <strong>record trading strength</strong> alongside a{" "}
                <strong>persistent accounting deficit</strong>. In 2025 group
                income reached <strong>£1.48bn</strong> and adjusted EBITDA hit
                a record of roughly <strong>£123m</strong> (up 33.5%), yet the
                charity still reported a post-tax deficit of{" "}
                <strong>£58.8m</strong> — the bulk of which (approximately £27m)
                was a non-cash fair-value accounting adjustment, leaving an
                underlying deficit of about £31.4m, a modest improvement on 2024.
              </p>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-6">
                Over the decade, income nearly doubled from £840m (2016) to
                £1.48bn (2025), driven overwhelmingly by the{" "}
                <strong>hospitals division</strong>, which now generates roughly
                70% of income and rides record NHS waiting lists that have pushed
                patients toward private medical insurance (PMI) and self-pay.
              </p>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="kpi-card">
                  <div className="kpi-value">£1.48bn</div>
                  <div className="kpi-label">Group Income (2025)</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-value">~£123m</div>
                  <div className="kpi-label">Adjusted EBITDA (Record)</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-value">£166m</div>
                  <div className="kpi-label">Social Value Created</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-value">(£58.8m)</div>
                  <div className="kpi-label">Post-Tax Deficit</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-value">+33.5%</div>
                  <div className="kpi-label">EBITDA Growth YoY</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-value">18,566</div>
                  <div className="kpi-label">Avg. Employees</div>
                </div>
              </div>

              {/* Bottom-line callout */}
              <div className="callout-box">
                <p className="callout-title">
                  <Target className="inline h-4 w-4 mr-1.5 -mt-0.5" />
                  Bottom Line
                </p>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Nuffield Health&apos;s decade has been a hospital-led growth
                  story masking a structural challenge in{" "}
                  <strong>Fitness & Wellbeing</strong>: a large, capital-hungry,
                  low-margin estate where evidenced customer complaints about{" "}
                  <em>
                    ageing equipment, slow maintenance and above-market pricing
                  </em>{" "}
                  threaten retention. The single most valuable strategic asset —
                  a genuinely &ldquo;connected&rdquo; hospital + gym + clinic
                  model no budget competitor can replicate — is under-exploited.
                  The priority to 2030 is to defend fitness pricing power through
                  a funded equipment-refresh cycle and connected-health
                  differentiation, while managing rising NHS-commissioning
                  volatility on the hospital side.
                </p>
              </div>

              {/* Three things to know */}
              <div className="mt-6">
                <p className="text-sm font-bold text-[#002D72] mb-3">
                  Three things to know:
                </p>
                <div className="space-y-3">
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#002D72] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      1
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      <strong>Growth is real but margin-thin.</strong> Record
                      EBITDA (~£123m) coexists with a decade of deficits; cost
                      inflation (energy, National Insurance, wages) keeps eroding
                      the surplus.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#002D72] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      2
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      <strong>Fitness is the soft spot.</strong> The division
                      grew only £12.3m in 2025 versus hospitals&apos; £34.6m,
                      and carries the reputational risk (documented
                      equipment/maintenance complaints).
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#002D72] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      3
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      <strong>The demand tailwind is cooling and shifting.</strong>{" "}
                      Private-acute market growth slowed to 6.9% in 2024;
                      self-pay has plateaued; NHS commissioning of the
                      independent sector is tightening in 2026.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ══════════════════════════════════════════
                CORPORATE CONTEXT
            ══════════════════════════════════════════ */}
            <section id="corporate-context" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">1. Corporate Context</h2>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                Nuffield Health (registered charity no. 205533; company no.
                00576970) was founded in 1957 and is constituted as a company
                limited by guarantee. It receives no shareholder funding or
                donations; every pound reinvested must be earned through trading.
                As of 2025 it operates{" "}
                <strong>35 hospitals</strong>,{" "}
                <strong>110 fitness & wellbeing centres</strong>, healthcare
                clinics and 200+ workplace wellbeing services, employing an
                average of <strong>18,566</strong> people.
              </p>

              <h3 className="subsection-heading">
                1.1 Leadership and Recent Structural Moves
              </h3>

              <div className="space-y-3 mb-4">
                {[
                  {
                    bold: "Alex Perry",
                    text: " became group CEO, succeeding ",
                    bold2: "Steve Gray",
                    text2: ", who retired in 2024 after nine years. Perry's total remuneration exceeded £2m in 2025. ",
                    bold3: "Dr Davina Deniszczyc",
                    text3: " is charity and medical director.",
                  },
                  {
                    bold: "2021:",
                    text: " Acquired five hospitals from Aspen Healthcare (Parkside, Highgate, The Holly, Cancer Centre London, The Edinburgh Clinic), strengthening the M25 corridor and east-coast Scotland.",
                  },
                  {
                    bold: "2022:",
                    text: " Opened Nuffield Health at St Bartholomew's, the first independent hospital in the City of London.",
                  },
                  {
                    bold: "Nov 2024:",
                    text: " Closed the Merton Abbey gym, reducing the fitness estate to 110 sites.",
                  },
                  {
                    bold: "Nov 2025:",
                    text: ' Ceased operations at St Bartholomew\'s and handed back the lease on the £70m facility; the NHS is taking over the site.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0078AA] flex-shrink-0 mt-1.5" />
                    <p className="text-sm text-gray-800 leading-relaxed">
                      <strong>{item.bold}</strong>
                      {item.text}
                      {item.bold2 && <strong>{item.bold2}</strong>}
                      {item.text2}
                      {item.bold3 && <strong>{item.bold3}</strong>}
                      {item.text3}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* ══════════════════════════════════════════
                TEN-YEAR FINANCIAL PERFORMANCE
            ══════════════════════════════════════════ */}
            <section
              id="financial-performance"
              className="scroll-mt-20 mb-14"
            >
              <h2 className="section-heading">
                2. Ten-Year Financial Performance (2016–2025)
              </h2>

              <h3 className="subsection-heading">
                2.1 The Headline Trajectory
              </h3>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                The decade divides into three phases: steady pre-pandemic growth
                (2016–2019), the COVID shock and rapid rebound (2020–2021), and
                an inflation-squeezed but revenue-rich expansion (2022–2025).
              </p>

              {/* Financial Timeline Table */}
              <div className="overflow-x-auto mb-6 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[700px]">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Income</th>
                      <th className="num">Surplus/(Deficit)</th>
                      <th className="num">Adj. EBITDA</th>
                      <th className="num">Social Value</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FINANCIAL_TIMELINE.map((row) => (
                      <tr
                        key={row.year}
                        className={
                          row.highlight ? "bg-[#F2F4F7]" : ""
                        }
                      >
                        <td className="font-semibold text-[#002D72]">
                          {row.year}
                        </td>
                        <td className="num font-medium">
                          £{row.income}m
                        </td>
                        <td
                          className={`num ${
                            row.surplus.startsWith("(")
                              ? "text-deficit"
                              : row.surplus.startsWith("+")
                                ? "text-surplus"
                                : "text-[#6E7682]"
                          }`}
                        >
                          {row.surplus.startsWith("(")
                            ? `(${row.surplus.replace(/[()]/g, "")})`
                            : row.surplus === "n/d"
                              ? "n/d"
                              : `+${row.surplus}`}
                          {row.surplus !== "n/d" ? "m" : ""}
                        </td>
                        <td className="num">{row.ebitda === "n/d" ? "n/d" : `£${row.ebitda}m`}</td>
                        <td className="num">{row.socialValue === "n/d" ? "n/d" : `£${row.socialValue}m`}</td>
                        <td className="text-xs text-gray-600 max-w-[180px]">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#6E7682] mb-6 italic">
                Table 1. Nuffield Health financial timeline, 2016–2025 (£m
                unless stated). n/d = not disclosed.
              </p>

              {/* Callout: Reading the deficit */}
              <div className="callout-box">
                <p className="callout-title">
                  <TrendingUp className="inline h-4 w-4 mr-1.5 -mt-0.5" />
                  Reading the Deficit
                </p>
                <p className="text-sm text-gray-800 leading-relaxed">
                  The recurring deficit is <em>not</em> a trading failure —
                  adjusted EBITDA rose every year since 2022. The gap is driven
                  by depreciation/amortisation on a large estate, financing
                  costs, and one-off/non-cash items. In 2025 the £58.8m
                  headline deficit included a ~£27m non-cash fair-value
                  adjustment; excluding it, the underlying deficit was ~£31.4m —
                  roughly £5m better than 2024.
                </p>
              </div>

              {/* Chart: Revenue Trend */}
              <div className="figure-container">
                <img
                  src="/charts/revenue_trend_2016_2026.png"
                  alt="Group Income & Adjusted EBITDA, 2016–2025"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure 1.</strong> Group income (£m, bars) with
                  adjusted EBITDA overlay (line, 2022–2025). 2020 bar shaded
                  grey to mark the COVID-19 impact.
                </p>
              </div>

              {/* Chart: Deficit vs EBITDA */}
              <div className="figure-container">
                <img
                  src="/charts/deficit_vs_ebitda.png"
                  alt="Strong EBITDA, Persistent Headline Deficit"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure 2.</strong> Post-tax surplus/(deficit) (red/green
                  bars) vs. adjusted EBITDA (blue bars, 2022–2025). The visual
                  disconnect between rising EBITDA and persistent headline
                  deficit is the defining financial narrative.
                </p>
              </div>

              {/* Divisional Split */}
              <h3 className="subsection-heading">
                2.2 Divisional Split: Hospitals Carry the Group
              </h3>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                The pattern is unambiguous:{" "}
                <strong>hospitals drive both the level and the growth of income</strong>,
                while fitness is a large but slower-growing, lower-margin
                contributor.
              </p>

              {/* Divisional Revenue Table */}
              <div className="overflow-x-auto mb-6 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[700px]">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th className="num">Hospitals</th>
                      <th className="num">Fitness/Other</th>
                      <th className="num">YoY Hosp.</th>
                      <th className="num">YoY Fit.</th>
                      <th>Comment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIVISIONAL_DATA.map((row) => (
                      <tr
                        key={row.year}
                        className={row.highlight ? "bg-[#F2F4F7]" : ""}
                      >
                        <td className="font-semibold text-[#002D72]">
                          {row.year}
                        </td>
                        <td className="num font-medium">
                          {row.hospitals.startsWith("+")
                            ? row.hospitals
                            : `£${row.hospitals}m`}
                        </td>
                        <td className="num">
                          {row.fitness === "n/d"
                            ? "n/d"
                            : `£${row.fitness}m`}
                        </td>
                        <td className="num text-sm">{row.yoyHosp}</td>
                        <td className="num text-sm">{row.yoyFit}</td>
                        <td className="text-xs text-gray-600">
                          {row.comment}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#6E7682] mb-6 italic">
                Table 2. Divisional revenue (£m). 2025 row shows YoY growth
                rather than absolute revenue.
              </p>

              {/* Chart: Divisional Split */}
              <div className="figure-container">
                <img
                  src="/charts/divisional_revenue_split.png"
                  alt="Divisional Revenue Split"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure 3.</strong> Absolute and percentage divisional
                  revenue split, 2022–2024. Hospitals consistently account for
                  ~71–72% of group income.
                </p>
              </div>
            </section>

            {/* ══════════════════════════════════════════
                REAL ISSUES
            ══════════════════════════════════════════ */}
            <section id="real-issues" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">
                3. The Real Issues — Evidence-Based
              </h2>

              {/* Issue 1 */}
              <h3 className="subsection-heading">
                3.1 Ageing Gym Equipment & Deferred Maintenance
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                This is the most consistent, specific and reputationally damaging
                theme in customer feedback. Verbatim Trustpilot reviews describe:
              </p>
              <div className="space-y-2 mb-4 ml-4">
                {[
                  'Equipment "over 10 years old … past its commercial life" and, at one club, "at least 1/3 of the gym equipment … totally out of order".',
                  'Changing rooms with "tiles falling off the walls, sinks not working, broken lockers with rusty fittings".',
                  'A Farnborough member: paying £60/month yet unable to do "70% of my workout due to poorly maintained equipment".',
                  'Refits "continually being deferred", with head office — not local staff — controlling refit timing.',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-[#0078AA] mt-1">•</span>
                    <p className="text-sm text-gray-700 leading-relaxed italic">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-800 mb-4">
                Positively, targeted investment is happening: a{" "}
                <strong>
                  full gym refit and environment overhaul at Nuffield Health
                  Crawley
                </strong>{" "}
                was completed in 2025 — evidence the refresh programme exists but
                is not yet keeping pace with the estate.
              </p>

              <div className="callout-box">
                <p className="callout-title">
                  <AlertTriangle className="inline h-4 w-4 mr-1.5 -mt-0.5" />
                  Why It Matters Commercially
                </p>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Nuffield&apos;s premium positioning (£50–£65/month) is only
                  defensible if the physical product is demonstrably premium.
                  When members compare a £64/month Nuffield club unfavourably
                  with £18–£40 budget/local-authority gyms{" "}
                  <em>on equipment condition</em>, the price premium becomes a
                  churn driver rather than a value signal.
                </p>
              </div>

              {/* Complaint chart */}
              <div className="figure-container">
                <img
                  src="/charts/gym_complaints_breakdown.png"
                  alt="Gym Complaint Breakdown"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure 4.</strong> Complaint themes from Trustpilot
                  reviews of Fitness & Wellbeing centres (illustrative
                  categorisation of a self-selected sample — see report caveats).
                </p>
              </div>

              {/* Issue 2 */}
              <h3 className="subsection-heading">
                3.2 Pricing vs Perceived Value
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                Members repeatedly cite annual price increases against{" "}
                <em>declining</em> service, alongside opaque or hard-to-exit
                cancellation terms (e.g. a long-standing St Albans member
                describing membership prices rising &ldquo;despite declining
                service&rdquo; and difficulty cancelling). The risk is a
                value-perception gap widening precisely as budget operators raise
                quality.
              </p>

              {/* Issue 3 */}
              <h3 className="subsection-heading">
                3.3 Low-Margin, Capital-Hungry Fitness Division
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                Fitness grew just £12.3m in 2025 versus hospitals&apos; £34.6m.
                The estate is energy-intensive (pools, saunas) — a major reason
                energy costs spiked £33m in 2022. Every deferred refit trades
                short-term cash for long-term retention risk.
              </p>

              {/* Issue 4 */}
              <h3 className="subsection-heading">3.4 Competitive Intensity</h3>

              <div className="overflow-x-auto mb-4 -mx-4 sm:mx-0 px-4 sm:px-0">
                <table className="report-table min-w-[500px]">
                  <thead>
                    <tr>
                      <th>Arena</th>
                      <th>Key Competitors</th>
                      <th>Benchmark</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPETITOR_DATA.map((row) => (
                      <tr
                        key={row.arena}
                        className={row.highlight ? "bg-[#F2F4F7]" : ""}
                      >
                        <td className="font-semibold text-[#002D72]">
                          {row.arena}
                        </td>
                        <td className="text-sm text-gray-700">
                          {row.competitors}
                        </td>
                        <td className="text-sm text-gray-600">
                          {row.benchmark}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#6E7682] mb-4 italic">
                Table 3. Selected competitor context (latest reported figures).
              </p>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                <strong>Spire</strong> reported FY2025 total revenue up 4.5% to
                £1.58bn and adjusted EBITDA up 3.2% to £268.6m (from £260.0m in
                2024) — a useful margin benchmark. On the value fitness side,{" "}
                <strong>PureGym added 43 UK sites</strong> in the 12 months to
                31 March 2025, per Leisure DB.
              </p>

              {/* Issue 5 */}
              <h3 className="subsection-heading">
                3.5 NHS-Commissioning Volatility
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                The independent sector&apos;s NHS-funded income is tightening.
                Spire&apos;s CFO warned on its FY2025 earnings call (5 March
                2026) that &ldquo;multiple integrated care boards have imposed
                activity management plans … we expect NHS revenue to be down
                about 25% in Q1&rdquo; 2026, with NHS work representing 30% of
                hospital revenue — a &ldquo;material uncertainty.&rdquo;
                Nuffield&apos;s NHS-funded activity (Patient Choice, community
                diagnostic centres, waiting-list initiatives) faces the same
                headwind.
              </p>

              {/* Issue 6 */}
              <h3 className="subsection-heading">
                3.6 Workforce and Digital/BI Maturity
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-800 mb-4">
                Staff-related costs rose to £566m in 2025 while average headcount
                fell 4% to 18,566 — a productivity/efficiency signal. On digital,
                Nuffield delivered a{" "}
                <strong>
                  consultant-booking integration with Bupa
                </strong>
                , indicating active but still-maturing interoperability.
                Data/BI maturity and a fully &ldquo;connected&rdquo; digital
                member–patient journey remain a gap versus the strategic promise
                of the connected-health model.
              </p>
            </section>

            {/* ══════════════════════════════════════════
                MARKET OUTLOOK
            ══════════════════════════════════════════ */}
            <section id="market-outlook" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">4. Market Outlook to 2030</h2>

              <h3 className="subsection-heading">
                4.1 UK Private Acute Healthcare: Growth Cooling, Mix Shifting
              </h3>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                LaingBuisson&apos;s 10th-edition{" "}
                <em>Private Acute Healthcare UK Market Report</em> values the
                total UK market at <strong>£13.79bn in 2024</strong>, with growth
                having &ldquo;fallen back to 6.9% in 2024 (4.2% in real
                terms)&rdquo; after three years of 9.8–13.7% growth. Independent
                acute hospitals were £7.2bn, clinics £5.73bn, and NHS Private
                Patient Units £852m (+13.4% real).
              </p>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                Critically, <strong>self-pay has plateaued</strong> (growth &lt;
                0.1% in 2024) as consumers cut discretionary spend — wider
                economic uncertainty, not improved NHS access, is the cause. PMI
                covered 6.5m people in 2024 with £4bn of claims (+13%). One
                external forecast models the UK private healthcare market growing
                at <strong>~3.4% CAGR to 2033</strong>; treat as a projection.
              </p>

              <div className="callout-box">
                <p className="callout-title">
                  <TrendingUp className="inline h-4 w-4 mr-1.5 -mt-0.5" />
                  Interpretation for Nuffield
                </p>
                <p className="text-sm text-gray-800 leading-relaxed">
                  The demand engine is rotating from self-pay (cooling) toward
                  PMI (resilient) and NHS PPU-style activity (growing).{" "}
                  <strong>Payor-mix agility</strong> — not blanket volume growth
                  — is the 2026–2030 winning move.
                </p>
              </div>

              <h3 className="subsection-heading">
                4.2 NHS Waiting Lists: High, but Falling
              </h3>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                The waiting list peaked at{" "}
                <strong>7.7m (Sept 2023)</strong>, fell to 7.29m by end-2025,
                and by <strong>April 2026 stood at 7.22m cases</strong> (~6.11m
                individual patients), per BMA analysis of NHS England RTT data
                (having briefly touched 7.11m in March 2026, the lowest since
                late 2022). NHS England reports that in March 2026,{" "}
                <strong>65.3% of patients were within the 18-week standard</strong>{" "}
                — &ldquo;the largest year-on-year reduction in 16 years&rdquo; —
                but still far from the{" "}
                <strong>
                  92% constitutional standard the government has pledged to
                  restore by March 2029
                </strong>
                . A structurally high list persists, sustaining private demand,
                even as headline numbers slowly improve.
              </p>

              {/* NHS Waiting List Chart */}
              <div className="figure-container">
                <img
                  src="/charts/nhs_waitinglist_trajectory.png"
                  alt="NHS Waiting List Trajectory"
                  loading="lazy"
                />
                <p className="figure-caption">
                  <strong>Figure 5.</strong> NHS England RTT waiting list
                  trajectory (left axis, millions of cases) and % within 18-week
                  standard (right axis). Dashed gold line: 92% constitutional
                  target pledged by March 2029.
                </p>
              </div>

              <h3 className="subsection-heading">
                4.3 UK Fitness: Record Highs, Value-Led Growth
              </h3>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                Per Leisure DB&apos;s{" "}
                <em>State of the UK Fitness Industry Report 2025</em>:{" "}
                <strong>7,202 gyms</strong>, <strong>11.3m members</strong>{" "}
                (+5.4%), <strong>16.6% penetration</strong> and market value up
                over £500m to <strong>£6.5bn</strong> — all-time highs.
                ukactive&apos;s 2026 report cites penetration reaching 18% and
                12.2m members.
              </p>

              <p className="text-[15px] leading-relaxed text-gray-800 mb-3">
                Growth is disproportionately{" "}
                <strong>value-led</strong> (PureGym, The Gym Group, JD Gyms own
                94% of low-cost clubs), with &ldquo;omni-fitness&rdquo; and
                wellness/recovery cited as the emerging &ldquo;blue ocean&rdquo;
                — directly relevant to Nuffield&apos;s connected-health
                advantage.
              </p>
            </section>

            {/* ══════════════════════════════════════════
                RECOMMENDATIONS
            ══════════════════════════════════════════ */}
            <section id="recommendations" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">
                5. Recommendations (as of July 2026)
              </h2>

              {/* A. Commercial */}
              <h3 className="subsection-heading">
                A. Commercial / Trading (Hospitals)
              </h3>
              <div className="space-y-2.5 mb-3 ml-4">
                {[
                  {
                    n: 1,
                    text: (
                      <>
                        <strong>Rebalance payor mix toward PMI and higher-acuity private work</strong> as self-pay cools and NHS commissioning tightens. Benchmark pricing/acuity optimisation against Spire's margin discipline (17.8% hospitals EBITDA margin).
                      </>
                    ),
                  },
                  {
                    n: 2,
                    text: (
                      <>
                        <strong>Hedge NHS-commissioning volatility.</strong> Assume a Spire-style NHS revenue shock scenario (~25% Q1 dips) in 2026 budgeting; diversify across ICBs and lean into community diagnostic centre and Patient Choice channels where funded.
                      </>
                    ),
                  },
                  {
                    n: 3,
                    text: (
                      <>
                        <strong>Capture displaced waiting-list demand</strong> in the longest-wait specialties (orthopaedics, ophthalmology) where the independent sector already dominates NHS-funded activity.
                      </>
                    ),
                  },
                ].map((item) => (
                  <div key={item.n} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {item.n}
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6E7682] border-l-2 border-[#C49628] pl-3 py-1.5 bg-[#FDF5E6] rounded-r-md mb-6">
                <strong className="text-[#C49628]">Trigger to change course:</strong>{" "}
                if PMI claims growth falls below ~5% or self-pay declines
                year-on-year for two consecutive quarters, accelerate NHS-funded
                and corporate/occupational-health channels.
              </p>

              {/* B. Fitness */}
              <h3 className="subsection-heading">
                B. Fitness & Wellbeing (The Fix-It Priority)
              </h3>
              <div className="space-y-2.5 mb-3 ml-4">
                {[
                  {
                    n: 1,
                    text: (
                      <>
                        <strong>Fund a systematic, published multi-year equipment-refresh cycle</strong> (target: no cardio/resistance asset beyond ~7 years of commercial life). The Crawley refit is the template — scale it.
                      </>
                    ),
                  },
                  {
                    n: 2,
                    text: (
                      <>
                        <strong>Tighten maintenance SLAs</strong> with transparent local reporting; &ldquo;out-of-order for months&rdquo; is the single most cited churn driver.
                      </>
                    ),
                  },
                  {
                    n: 3,
                    text: (
                      <>
                        <strong>Protect the price premium with proof.</strong> Bundle connected-health value (physiotherapy, GP, health assessments, Joint Pain Programme) into membership tiers so the premium is justified by outcomes, not brand alone.
                      </>
                    ),
                  },
                  {
                    n: 4,
                    text: (
                      <>
                        <strong>Simplify cancellation and be transparent on price rises</strong> to remove a recurring reputational irritant.
                      </>
                    ),
                  },
                ].map((item) => (
                  <div key={item.n} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {item.n}
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6E7682] border-l-2 border-[#C49628] pl-3 py-1.5 bg-[#FDF5E6] rounded-r-md mb-6">
                <strong className="text-[#C49628]">Trigger to change course:</strong>{" "}
                if fitness net member growth or Trustpilot fitness sentiment
                deteriorates, prioritise capex reallocation from expansion to
                estate renewal.
              </p>

              {/* C. Connected Health */}
              <h3 className="subsection-heading">C. Connected Health & Digital/BI</h3>
              <div className="space-y-2.5 mb-3 ml-4">
                {[
                  {
                    n: 1,
                    text: (
                      <>
                        <strong>Weaponise the connected model</strong> — hospital + gym + clinic + workplace is the one thing PureGym, David Lloyd, Spire or Circle cannot each replicate. Make prevention-to-treatment referral pathways the core brand narrative (aligned to the &ldquo;wellness/recovery blue ocean&rdquo; and the NHS prevention agenda).
                      </>
                    ),
                  },
                  {
                    n: 2,
                    text: (
                      <>
                        <strong>Extend interoperability</strong> beyond the Bupa booking integration; invest in member/patient data unification and BI maturity to drive retention analytics and payor-mix optimisation.
                      </>
                    ),
                  },
                ].map((item) => (
                  <div key={item.n} className="flex items-start gap-2.5">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#0078AA] text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {item.n}
                    </span>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* D. Estate */}
              <h3 className="subsection-heading">D. Estate Rationalisation</h3>
              <p className="text-[15px] leading-relaxed text-gray-800">
                Continue disciplined pruning (Merton Abbey, St Bartholomew&apos;s)
                where sites are sub-scale or strategically misaligned,
                redeploying capital into estate renewal and connected-health
                capacity.
              </p>
            </section>

            {/* ══════════════════════════════════════════
                CAVEATS
            ══════════════════════════════════════════ */}
            <section id="caveats" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">6. Caveats & Data Notes</h2>

              <div className="caveat-box">
                <div className="space-y-2.5">
                  {[
                    {
                      bold: "Derived figures.",
                      text: "2025 adjusted EBITDA is reported as \"record ~£123m\" (task reference £122.7m); growth was reported as +33.5%. The implied 2024 comparative (~£92m) is derived, not directly stated. 2025 divisional percentage growth (+3.3% hospitals, +3.7% fitness) matches the task brief; the absolute £-increases (+£34.6m, +£12.3m) are confirmed by trade press.",
                    },
                    {
                      bold: "CQC ratings.",
                      text: "\"100% of hospitals rated Good or Outstanding\" is confirmed for 2022 and is a consistent Nuffield claim; a distinct 2025-dated 100% metric could not be independently re-verified from a 2025 source. Historic figures around 94% appear in earlier communications.",
                    },
                    {
                      bold: "Trustpilot",
                      text: "(4.4/5) reflects self-selected reviewers and mixes hospital and fitness feedback; complaint-theme charts are illustrative, not a statistically weighted sample.",
                    },
                    {
                      bold: "Market forecasts",
                      text: "(e.g. ~3.4% CAGR to 2033; ukactive 18% penetration) are third-party projections and subject to revision.",
                    },
                    {
                      bold: "n/d",
                      text: "in tables = not disclosed / not located in public sources within scope.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Shield className="h-3.5 w-3.5 text-[#C49628] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-700 leading-relaxed">
                        <strong>{item.bold}</strong> {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ══════════════════════════════════════════
                SOURCES
            ══════════════════════════════════════════ */}
            <section id="sources" className="scroll-mt-20 mb-14">
              <h2 className="section-heading">Sources</h2>
              <div className="columns-1 sm:columns-2 gap-6">
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-gray-700 leading-relaxed">
                  {SOURCES.map((source, i) => (
                    <li key={i} className="break-inside-avoid">
                      {source}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* ══════════ STICKY FOOTER ══════════ */}
      <footer className="border-t border-gray-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between text-[11px] text-[#6E7682]">
          <span>Nuffield Health — Decade Review & Outlook to 2030</span>
          <span>Independent Analytical Report · Data to July 2026</span>
        </div>
      </footer>

      {/* ══════════ BACK TO TOP BUTTON ══════════ */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="no-print fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full bg-[#002D72] text-white shadow-lg flex items-center justify-center hover:bg-[#001D4F] transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}