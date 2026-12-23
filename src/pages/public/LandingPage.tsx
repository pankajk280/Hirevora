import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PublicNavbar } from '../../components/layout/PublicNavbar';
import { BrandMark } from '../../components/common/BrandMark';
import { Avatar } from '../../components/common/Avatar';
import { TESTIMONIALS } from '../../data/mockData';

const FEATURES = [
  {
    index: '01.',
    title: 'AI-Powered Job Matching',
    description:
      'Compare every listing against your core stack, experience range, and location preferences with transparent skill-overlap breakdowns.',
  },
  {
    index: '02.',
    title: 'Smart Resume Analysis',
    description:
      'Review ATS readability notes, missing keywords, and role-specific improvement suggestions before sending your next application.',
  },
  {
    index: '03.',
    title: 'Centralised Application Tracking',
    description:
      'Move roles seamlessly between Saved, Applied, Assessment, Interview, and Offer across table and Kanban views with timestamped history.',
  },
  {
    index: '04.',
    title: 'Automated Job Discovery',
    description:
      'Aggregate relevant openings across India and international remote markets into one searchable, filterable workspace.',
  },
  {
    index: '05.',
    title: 'Intelligent Job Recommendations',
    description:
      'Focus on high-fit roles first with curated rankings, plain-language match explanations, and practical skills worth adding next.',
  },
];

const STEPS = [
  {
    step: '1',
    title: 'Create your profile',
    description: 'Set your core stack, target roles, salary floor, and preferred locations across India or remote global hubs.',
  },
  {
    step: '2',
    title: 'Upload your resume',
    description: 'Add PDF or DOCX resume variants, assign a primary copy, and inspect sample ATS readiness feedback.',
  },
  {
    step: '3',
    title: 'Discover matching jobs',
    description: 'Filter listings by work mode, compensation, and skill overlap to prioritize opportunities worth your time.',
  },
  {
    step: '4',
    title: 'Apply and track progress',
    description: 'Log every submission, manage interview notes, and monitor pipeline status from one calm workspace.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    audience: 'For active individual job seekers',
    price: 'Free',
    cadence: 'Demo portfolio plan',
    items: [
      'Up to 50 saved listings',
      'Full job search & multi-facet filters',
      'Table & Kanban application tracker',
      '1 primary resume & sample ATS notes',
    ],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Pro Search',
    audience: 'For targeted engineering searches',
    price: '₹499',
    cadence: 'per month · illustrative',
    items: [
      'Unlimited saved roles & applications',
      'Multiple role-specific resume variants',
      'Detailed skill-gap & match breakdowns',
      'Configurable Auto Apply simulation rules',
    ],
    cta: 'Get Started',
    highlight: true,
  },
  {
    name: 'Career Sprint',
    audience: 'For relocation & senior transitions',
    price: '₹1,299',
    cadence: 'per quarter · illustrative',
    items: [
      'Global remote & visa-sponsor feeds',
      'Priority interview prep checklist templates',
      'Exportable application pipeline summaries',
      'Dedicated timeline & offer comparison log',
    ],
    cta: 'Explore Plan',
    highlight: false,
  },
];

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400">
              Your AI-Powered Career Companion
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white">
              Your Next Opportunity Starts with JobPilot.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              Discover relevant jobs, understand your match, and manage your applications with the power of AI — built for engineers and professionals exploring roles across India and global markets.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="whitespace-nowrap">India &amp; Global Remote</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="whitespace-nowrap">Demo Workspace</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="whitespace-nowrap">ASP.NET Core Ready</span>
            </div>
          </div>

          {/* Crisp Product Preview Surface */}
          <div className="lg:col-span-6">
            <div
              aria-label="JobPilot dashboard preview"
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/60">
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Workspace Overview · Demo Snapshot
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  10 Active Roles
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800">
                  <div className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Recommended</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
                      09
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Submitted</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-white">
                      06
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Interviews</p>
                    <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
                      01
                    </p>
                  </div>
                </div>

                {[
                  {
                    role: 'Senior .NET Developer',
                    meta: 'TechNova · Pune, India · ₹14–20 LPA',
                    skills: 'C# · ASP.NET Core · SQL Server · React',
                    match: '94%',
                    status: 'Interview Scheduled',
                  },
                  {
                    role: 'Full-Stack Engineer (React + .NET)',
                    meta: 'FinBridge Systems · Bengaluru · ₹18–26 LPA',
                    skills: 'TypeScript · React · ASP.NET Core',
                    match: '91%',
                    status: 'Under Review',
                  },
                  {
                    role: 'Backend Software Engineer',
                    meta: 'NordicStack · Berlin (Remote) · €65k–€82k',
                    skills: 'C# · REST APIs · Docker',
                    match: '86%',
                    status: 'Saved',
                  },
                ].map((item) => (
                  <div key={item.role} className="flex items-start justify-between gap-4 p-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.role}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400">
                        {item.meta}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-500">
                        {item.skills}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-sm font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
                        {item.match} match
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Structured tooling for a disciplined job search
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Replace scattered tabs and spreadsheets with a unified workspace built to evaluate suitability before you apply.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat, idx) => (
            <article
              key={feat.title}
              className={`border-t border-slate-200 pt-5 dark:border-slate-800 ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <span className="font-mono text-xs font-medium text-indigo-700 dark:text-indigo-400">
                {feat.index}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {feat.title}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {feat.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              How JobPilot works
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              Four deliberate steps from profile setup to offer comparison.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-400">
                  Step 0{s.step}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            Transparent plans
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Pricing shown below is illustrative for this portfolio demonstration. Every feature inside this demo runs free in your browser.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-xl border p-6 ${
                plan.highlight
                  ? 'border-indigo-600 bg-white shadow-sm dark:border-indigo-500 dark:bg-slate-900'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <p className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                {plan.name}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{plan.audience}</p>
              <div className="mt-5 flex items-baseline gap-2 border-b border-slate-100 pb-5 dark:border-slate-800">
                <span className="font-mono text-3xl font-semibold tabular-nums text-slate-950 dark:text-white">
                  {plan.price}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{plan.cadence}</span>
              </div>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`mt-6 block w-full rounded-lg px-4 py-2.5 text-center text-sm font-medium transition-colors ${
                  plan.highlight
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'border border-slate-300 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials (Sample / Demo Content) */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/30">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                How engineers use the workflow
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Sample stories displayed for portfolio demonstration purposes.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Avatar src={t.avatar} alt={t.name} name={t.name} size="md" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {t.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {t.role} · {t.company}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-400">
                      {t.metric}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-950 px-6 py-14 text-center text-white sm:px-12 dark:border-slate-800 dark:bg-indigo-950/40">
          <h2 className="mx-auto max-w-xl font-display text-3xl font-bold tracking-tight">
            Ready to organize your job search?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300 sm:text-base">
            Explore the interactive JobPilot workspace using preloaded demo roles across Pune, Bengaluru, Hyderabad, Berlin, London, and Singapore.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-400 whitespace-nowrap"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              Sign in to Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <BrandMark />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Your AI-Powered Career Companion. Portfolio frontend demo built with React, TypeScript, and Tailwind CSS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 dark:hover:text-white">How It Works</a>
            <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white">Pricing</a>
            <Link to="/login" className="hover:text-slate-900 dark:hover:text-white">Login</Link>
            <span className="text-slate-400">© 2026 JobPilot</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
