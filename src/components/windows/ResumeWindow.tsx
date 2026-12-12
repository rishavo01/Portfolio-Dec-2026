import { useState } from 'react';
import { Download, ExternalLink, FileText, Printer } from 'lucide-react';
import { EDUCATION_DATA, EXPERIENCE_DATA } from '../../data/appsData';
import { PROFILE } from '../../data/desktopData';

// Set to '/resume.pdf' once a standalone PDF file is placed in public/resume.pdf
const RESUME_PDF_PATH: string | null = null;

export default function ResumeWindow() {
  const hasPdf = Boolean(RESUME_PDF_PATH);
  const [viewMode, setViewMode] = useState<'document' | 'pdf'>(hasPdf ? 'pdf' : 'document');

  const handlePrintPdf = () => {
    const win = window.open('', '_blank', 'width=850,height=1050');
    if (!win) {
      window.print();
      return;
    }
    const expHtml = EXPERIENCE_DATA.map(
      (e) =>
        `<div style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;font-weight:700;">
            <span>${e.role} — ${e.organization}</span>
            <span style="color:#666;font-weight:500;">${e.status}</span>
          </div>
          <p style="margin:3px 0 4px;color:#333;">${e.summary}</p>
          <ul style="margin:0;padding-left:18px;color:#444;">${e.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>`
    ).join('');

    win.document.write(`<!doctype html>
      <html>
        <head>
          <title>${PROFILE.name} — Résumé</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, "Inter", sans-serif; color: #111; max-width: 740px; margin: 36px auto; padding: 0 24px; line-height: 1.5; font-size: 13px; }
            h1 { margin: 0; font-size: 24px; }
            h2 { margin: 18px 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
            .meta { color: #555; margin-top: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>${PROFILE.name}</h1>
          <div class="meta">${PROFILE.role} · ${PROFILE.location} · ${PROFILE.email} · github.com/rishavo01</div>
          <h2>Summary</h2>
          <p>Software developer, founder, and aspiring computer engineer from Nepal building practical multi-tenant web software and mentoring young developers.</p>
          <h2>Experience & Leadership</h2>
          ${expHtml}
          <h2>Education & Honors</h2>
          <p><strong>Deerwalk Sifal School</strong> — NEB Science, Class of 2026 · Best Coding & Computer Science Student Award.<br/>
          <strong>National Ideal Boarding School</strong> — Secondary Education Foundation.<br/>
          Next academic track: Pursuing Computer Engineering.</p>
          <h2>Core Stack</h2>
          <p><strong>Frontend:</strong> React, TypeScript, Vite, Tailwind CSS, Zustand · <strong>Backend:</strong> Node.js, Express, REST APIs, Socket.IO · <strong>Database:</strong> PostgreSQL, Prisma · <strong>Infrastructure:</strong> Linux, Docker, Nginx, Git, GitHub</p>
        </body>
      </html>`);
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div className="flex h-full flex-col bg-[#e5e5e3] text-[13px] text-[#1d1d1f]">
      {/* macOS Preview-style top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.1] bg-[#efefe9] px-[12px] py-[7px]">
        <div className="flex items-center gap-[8px]">
          <FileText className="h-[15px] w-[15px] text-[#55555a]" />
          <span className="text-[12px] font-semibold text-[#1d1d1f]">
            Rishav_Singh_Resume{hasPdf ? '.pdf' : ''}
          </span>
          {hasPdf && (
            <div className="ml-2 flex rounded-[4px] bg-black/[0.06] p-[2px] text-[11px]">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`rounded-[3px] px-[7px] py-[1.5px] font-semibold cursor-pointer ${
                  viewMode === 'pdf' ? 'bg-white shadow-sm' : 'text-[#55555a]'
                }`}
              >
                PDF Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('document')}
                className={`rounded-[3px] px-[7px] py-[1.5px] font-semibold cursor-pointer ${
                  viewMode === 'document' ? 'bg-white shadow-sm' : 'text-[#55555a]'
                }`}
              >
                Readable View
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-[6px]">
          {hasPdf && RESUME_PDF_PATH ? (
            <a
              href={RESUME_PDF_PATH}
              download="Rishav_Singh_Resume.pdf"
              className="inline-flex items-center gap-[5px] rounded-[4px] bg-[#0a60ff] px-[10px] py-[4px] text-[11.5px] font-semibold text-white hover:bg-[#0050e0]"
            >
              <Download className="h-[12px] w-[12px]" />
              <span>Download PDF</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-[5px] rounded-[4px] bg-[#0a60ff] px-[10px] py-[4px] text-[11.5px] font-semibold text-white hover:bg-[#0050e0] cursor-pointer"
            >
              <Printer className="h-[12px] w-[12px]" />
              <span>Save / Print PDF</span>
            </button>
          )}
        </div>
      </div>

      {/* Body: Embedded PDF preview if available, otherwise crisp printable A4 sheet */}
      {hasPdf && RESUME_PDF_PATH && viewMode === 'pdf' ? (
        <div className="flex-1 bg-[#525659]">
          <object
            data={RESUME_PDF_PATH}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Rishav Singh Résumé PDF"
          >
            <div className="flex h-full flex-col items-center justify-center p-6 text-white">
              <p className="text-[13px]">Your browser cannot preview PDFs inline.</p>
              <a
                href={RESUME_PDF_PATH}
                download
                className="mt-3 rounded bg-[#0a60ff] px-3 py-1.5 text-[12px] font-semibold text-white"
              >
                Download Résumé PDF
              </a>
            </div>
          </object>
        </div>
      ) : (
        <div className="macos-scroll selectable-text flex-1 overflow-y-auto px-[14px] py-[16px]">
          <article className="mx-auto max-w-[650px] rounded-[2px] bg-white px-[22px] py-[22px] shadow-[0_2px_12px_rgba(0,0,0,0.12)]">
            {/* Document Masthead */}
            <header className="border-b border-black/15 pb-[12px]">
              <h2 className="text-[20px] font-extrabold tracking-[-0.025em] text-[#111113]">
                {PROFILE.name}
              </h2>
              <p className="mt-[2px] text-[12.5px] font-semibold text-[#3a3a3c]">
                Software Developer · Founder &amp; Entrepreneur · Aspiring Computer Engineer
              </p>
              <div className="mt-[6px] flex flex-wrap items-center gap-x-[10px] gap-y-[3px] text-[11.5px] text-[#55555a]">
                <span>{PROFILE.location}</span>
                <span>·</span>
                <a href={PROFILE.socials.mail} className="text-[#0a60ff] hover:underline">
                  {PROFILE.email}
                </a>
                <span>·</span>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-[3px] text-[#0a60ff] hover:underline"
                >
                  github.com/rishavo01
                  <ExternalLink className="h-[10px] w-[10px]" />
                </a>
                <span>·</span>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0a60ff] hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </header>

            {/* Profile Summary */}
            <section className="mt-[14px]">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e6e73] border-b border-black/[0.08] pb-[4px]">
                Profile
              </h3>
              <p className="mt-[6px] text-[12.5px] leading-[1.6] text-[#2c2c2e]">
                Software developer and founder from Nepal focused on building practical multi-tenant web software, real-world business tools, and clean user interfaces. Founder of MeroPharma and co-founder of Inspired IT Services, with 120+ hours of programming mentoring and an upcoming academic track in Computer Engineering.
              </p>
            </section>

            {/* Experience */}
            <section className="mt-[14px]">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e6e73] border-b border-black/[0.08] pb-[4px]">
                Experience &amp; Leadership
              </h3>
              <div className="mt-[8px] space-y-[10px]">
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#111113]">
                        {exp.role} — {exp.organization}
                      </span>
                      <span
                        style={{ fontFamily: 'var(--font-mono)' }}
                        className="text-[10.5px] text-[#6e6e73]"
                      >
                        {exp.status}
                      </span>
                    </div>
                    <p className="mt-[2px] text-[12px] text-[#3a3a3c]">{exp.summary}</p>
                    <ul className="mt-[4px] space-y-[2px] pl-[15px] list-disc text-[11.5px] text-[#55555a]">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mt-[14px]">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e6e73] border-b border-black/[0.08] pb-[4px]">
                Education &amp; Honors
              </h3>
              <div className="mt-[8px] space-y-[7px] text-[12px]">
                {EDUCATION_DATA.schools.map((s) => (
                  <div key={s.name}>
                    <div className="flex flex-wrap justify-between gap-2 font-bold text-[#111113]">
                      <span>{s.name}</span>
                      <span className="font-normal text-[#6e6e73]">{s.program}</span>
                    </div>
                  </div>
                ))}
                <p className="text-[12px] text-[#3a3a3c]">
                  <strong>Award:</strong> Best Coding &amp; Computer Science Student (Grade 12, 2026) ·{' '}
                  <strong>Next Direction:</strong> Pursuing Computer Engineering.
                </p>
              </div>
            </section>

            {/* Core Technical Stack */}
            <section className="mt-[14px]">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6e6e73] border-b border-black/[0.08] pb-[4px]">
                Core Technical Stack
              </h3>
              <div className="mt-[6px] space-y-[3px] text-[12px] text-[#2c2c2e]">
                <p><strong>Frontend:</strong> React, TypeScript, JavaScript, Vite, Tailwind CSS, Zustand</p>
                <p><strong>Backend &amp; Realtime:</strong> Node.js, Express.js, REST APIs, Socket.IO, WebSockets</p>
                <p><strong>Database:</strong> PostgreSQL, Prisma ORM, SQL</p>
                <p><strong>Infrastructure &amp; Tools:</strong> Linux, Ubuntu, Docker, Docker Compose, Nginx, Git, GitHub</p>
              </div>
            </section>
          </article>
        </div>
      )}
    </div>
  );
}
