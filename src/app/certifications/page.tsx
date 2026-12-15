import { Metadata } from 'next';
import Link from 'next/link';
import { Award, ShieldCheck, ArrowRight, ChevronRight } from 'lucide-react';
import { ITIL_TOTAL_QUESTIONS } from '@/data/itil';

export const metadata: Metadata = {
  title: 'Certifications | Mosh Books',
  description:
    'Practical exam preparation modules for professional certifications. Build hands-on skills and test your knowledge with interactive practice labs.',
};

interface CertCard {
  slug: string;
  name: string;
  fullName: string;
  issuer: string;
  tagline: string;
  domains: number;
  questions: number;
  ready: boolean;
  accent: string;
  icon: typeof ShieldCheck;
}

const CERTS: CertCard[] = [
  {
    slug: 'cisa',
    name: 'CISA',
    fullName: 'Certified Information Systems Auditor',
    issuer: 'ISACA',
    tagline:
      'Master IT audit, governance, security and resilience with interactive practice across all five exam domains.',
    domains: 5,
    questions: 20,
    ready: true,
    accent: 'from-emerald-600 to-teal-700',
    icon: ShieldCheck,
  },
  {
    slug: 'itil',
    name: 'ITIL 4',
    fullName: 'ITIL 4 Certified Professional',
    issuer: 'Axelos',
    tagline:
      'Master IT service management with interactive practice across all five certification domains.',
    domains: 5,
    questions: ITIL_TOTAL_QUESTIONS,
    ready: true,
    accent: 'from-slate-600 to-slate-800',
    icon: ShieldCheck,
  },
  {
    slug: 'cism',
    name: 'CISM',
    fullName: 'Certified Information Security Manager',
    issuer: 'ISACA',
    tagline: 'Security management and governance practice. Coming soon.',
    domains: 4,
    questions: 0,
    ready: false,
    accent: 'from-sky-600 to-indigo-700',
    icon: ShieldCheck,
  },
  {
    slug: 'cissp',
    name: 'CISSP',
    fullName: 'Certified Information Systems Security Professional',
    issuer: '(ISC)²',
    tagline: 'Eight security domains of the (ISC)² Common Body of Knowledge. Coming soon.',
    domains: 8,
    questions: 0,
    ready: false,
    accent: 'from-violet-600 to-purple-700',
    icon: ShieldCheck,
  },
];

export default function CertificationsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 px-4 pb-20 pt-20 sm:pb-24 sm:pt-28">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
            <Award className="h-4 w-4" /> Professional Certification Prep
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Certifications
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
            Practical, hands-on prep for the certifications that move your career forward. Start
            with interactive practice, then drill the domains until they stick.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTS.map(cert => {
            const Icon = cert.icon;
            const content = (
              <div
                className={`group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900 ${
                  cert.ready ? 'hover:border-emerald-500/50' : 'opacity-80'
                }`}
              >
                <div
                  className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${cert.accent} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`}
                />
                <div className="flex items-center justify-between">
                  <div className={`rounded-2xl bg-gradient-to-br ${cert.accent} p-3 text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  {cert.ready ? (
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                      AVAILABLE
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      COMING SOON
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {cert.issuer}
                  </p>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {cert.fullName}
                  </p>
                </div>

                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  {cert.tagline}
                </p>

                <div className="mt-5 flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{cert.domains} domains</span>
                  <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                  <span>
                    {cert.questions > 0 ? `${cert.questions} practice questions` : 'No questions yet'}
                  </span>
                </div>

                <div className="mt-6 flex items-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  {cert.ready ? (
                    <>
                      Start practice <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  ) : (
                    <>Notify me when ready <ChevronRight className="ml-1 h-4 w-4" /></>
                  )}
                </div>
              </div>
            );

            return cert.ready ? (
              <Link key={cert.slug} href={`/certifications/${cert.slug}`} className="group">
                {content}
              </Link>
            ) : (
              <div key={cert.slug} className="group">
                {content}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
