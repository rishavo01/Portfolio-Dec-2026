import { useState } from 'react';
import { Award, Check, FileCheck2, X } from 'lucide-react';

interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  category: string;
  summary: string;
  previewImage?: string;
}

const ACHIEVEMENT_HIGHLIGHTS = [
  {
    title: 'Best Coding & Computer Science Student Award',
    context: 'Grade 12 · Class of 2026 · Deerwalk Sifal School',
    detail:
      'Recognized for excellence in programming, computer science coursework, and consistent technical initiative.',
  },
  {
    title: 'Entrepreneurship & Real-World SaaS Delivery',
    context: 'MeroPharma & Inspired IT Services',
    detail:
      'Founded MeroPharma (pharmacy management SaaS serving paying pharmacy customers in Nepal) and co-founded Inspired IT Services as Project Lead.',
  },
  {
    title: 'Programming Education & Rural Community Mentoring',
    context: '120+ Hours · Web Development & Mentorship',
    detail:
      'Delivered over 120 hours of programming instruction, rural web development outreach, and hands-on mentorship supporting young developers.',
  },
  {
    title: 'Programming Club Leadership & Hackathon Organization',
    context: 'Former President · Advanced Programming Club',
    detail:
      'Led student coding workshops, mentored peers on real projects, and helped organize and manage student hackathons.',
  },
];

const INTEGRATED_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'best-cs-award',
    title: 'Best Coding & Computer Science Student',
    issuer: 'Deerwalk Sifal School',
    category: 'Academic Honor · Grade 12 (2026)',
    summary:
      'Awarded for top performance in coding, software problem-solving, and computer science leadership.',
  },
  {
    id: 'deerwalk-internship',
    title: 'Software Development Internship Completion',
    issuer: 'Deerwalk',
    category: 'Industry Experience',
    summary:
      'Completed software development internship contributing inside a structured engineering environment.',
  },
  {
    id: 'neb-science-2026',
    title: 'NEB Science Track — Class of 2026',
    issuer: 'Deerwalk Sifal School',
    category: 'Academic Credential',
    summary:
      'Completed NEB Science curriculum with focus on computer science, physics, mathematics, and chemistry.',
  },
];

export default function AchievementsWindow() {
  const [viewingDoc, setViewingDoc] = useState<CertificateRecord | null>(null);

  return (
    <div className="relative flex h-full flex-col bg-[#ececeb] text-[13px] text-[#1d1d1f]">
      <div className="macos-scroll selectable-text flex-1 overflow-y-auto px-[16px] py-[14px]">
        {/* Header */}
        <div className="flex items-center gap-[12px] pb-[10px] border-b border-black/[0.09]">
          <img
            src="/assets/optimized/achievements.webp"
            onError={(e) => {
              e.currentTarget.src = '/assets/ACHIEVEMENTS.jpg';
            }}
            alt="Achievements"
            className="h-[44px] w-[52px] shrink-0 rounded-[2px] object-cover shadow-sm"
          />
          <div>
            <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">
              Achievements &amp; Certificates
            </h3>
            <p className="text-[12px] text-[#55555a]">
              Verified honors, leadership, entrepreneurship &amp; credentials
            </p>
          </div>
        </div>

        {/* Verified Achievements */}
        <section className="mt-[12px]">
          <div className="mb-[7px] flex items-center gap-[6px] text-[11px] font-bold uppercase tracking-wider text-[#6e6e73]">
            <Award className="h-[13px] w-[13px] text-[#d99b00]" />
            <span>Verified Milestones &amp; Honors</span>
          </div>

          <div className="space-y-[8px]">
            {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="rounded-[2px] bg-white px-[14px] py-[11px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-start gap-[9px]">
                  <span
                    aria-hidden="true"
                    className="mt-[2px] flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full bg-[#f5b82e] text-white"
                  >
                    <Check className="h-[10px] w-[10px] stroke-[3]" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-[13.5px] font-bold text-[#1d1d1f]">
                      {item.title}
                    </h4>
                    <div
                      style={{ fontFamily: 'var(--font-mono)' }}
                      className="mt-[1px] text-[10.5px] text-[#6e6e73]"
                    >
                      {item.context}
                    </div>
                    <p className="mt-[5px] text-[12.5px] leading-[1.55] text-[#3a3a3c]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Integrated Certificates & Document Viewer */}
        <section className="mt-[16px] pb-[6px]">
          <div className="mb-[7px] flex items-center justify-between gap-2">
            <div className="flex items-center gap-[6px] text-[11px] font-bold uppercase tracking-wider text-[#6e6e73]">
              <FileCheck2 className="h-[13px] w-[13px] text-[#0a60ff]" />
              <span>Certificates &amp; Academic Recognition</span>
            </div>
            <span className="text-[11px] text-[#6e6e73]">Click any record to view</span>
          </div>

          <div className="space-y-[7px]">
            {INTEGRATED_CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setViewingDoc(cert)}
                className="flex w-full items-center justify-between gap-3 rounded-[2px] bg-white px-[14px] py-[10px] text-left shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#f7f7f5] cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#1d1d1f]">{cert.title}</div>
                  <div className="text-[11.5px] text-[#55555a]">
                    {cert.issuer} · {cert.category}
                  </div>
                </div>
                <span className="shrink-0 rounded-[3px] border border-black/10 bg-[#f5f5f3] px-[8px] py-[2px] text-[11px] font-semibold text-[#1d1d1f]">
                  Inspect
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Full-size document / certificate detail modal overlay inside window */}
      {viewingDoc && (
        <div
          role="dialog"
          aria-label={viewingDoc.title}
          className="absolute inset-0 z-20 flex items-center justify-center bg-black/45 p-[16px] backdrop-blur-[2px]"
          onClick={() => setViewingDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-[6px] bg-white p-[18px] shadow-2xl border border-black/10"
          >
            <div className="flex items-start justify-between gap-3 pb-[10px] border-b border-black/[0.08]">
              <div>
                <div
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-[10.5px] uppercase tracking-wider text-[#0a60ff]"
                >
                  {viewingDoc.category}
                </div>
                <h4 className="mt-[2px] text-[15px] font-bold text-[#1d1d1f]">
                  {viewingDoc.title}
                </h4>
                <div className="text-[12px] font-medium text-[#55555a]">
                  Issued by {viewingDoc.issuer}
                </div>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setViewingDoc(null)}
                className="rounded-[4px] p-[4px] text-[#6e6e73] hover:bg-black/[0.06] hover:text-[#1d1d1f] cursor-pointer"
              >
                <X className="h-[15px] w-[15px]" />
              </button>
            </div>

            {viewingDoc.previewImage ? (
              <img
                src={viewingDoc.previewImage}
                alt={viewingDoc.title}
                className="mt-[12px] w-full rounded-[3px] border border-black/10 object-contain"
              />
            ) : (
              <div className="mt-[12px] rounded-[3px] border border-dashed border-black/15 bg-[#fafaf8] px-[14px] py-[16px]">
                <p className="text-[12.5px] leading-[1.6] text-[#2c2c2e]">
                  {viewingDoc.summary}
                </p>
                <p className="mt-[8px] text-[11px] text-[#6e6e73]">
                  Verified record for Rishav Singh. Scanned certificate images can be attached to this preview as they are added to <code className="rounded bg-black/[0.06] px-1">public/assets/</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
