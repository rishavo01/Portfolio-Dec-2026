import { ArrowUpRight, ExternalLink, FolderGit2, GitBranch, Github } from 'lucide-react';
import { PROFILE } from '../../data/desktopData';
import { useDesktopStore } from '../../store/useDesktopStore';

const VERIFIED_REPOS = [
  {
    name: 'Portfolio-Dec-2026',
    visibility: 'Public · Open Source (MIT)',
    language: 'TypeScript · React · Vite',
    summary:
      'Open-source macOS-inspired interactive developer portfolio built with React, TypeScript, Tailwind CSS, Motion, GSAP, and Zustand.',
    url: 'https://github.com/rishavo01/Portfolio-Dec-2026',
  },
];

const SELECTED_ENGINEERING = [
  {
    id: 'meropharma',
    name: 'MeroPharma',
    tag: 'Production SaaS',
    stack: 'React · TypeScript · Node.js · Express · PostgreSQL · Prisma · Docker',
    note: 'Multi-tenant pharmacy management platform covering POS billing, batch/expiry inventory, suppliers, and multi-store analytics.',
  },
  {
    id: 'inspired-it',
    name: 'Inspired IT Services',
    tag: 'Client Systems',
    stack: 'React · TypeScript · Node.js · Tailwind CSS',
    note: 'Websites, business software, and technical solutions delivered for real organizations.',
  },
  {
    id: 'discipline-os',
    name: 'Discipline OS',
    tag: 'PWA Application',
    stack: 'React · TypeScript · Zustand · PWA',
    note: 'Personal consistency, habit tracking, and daily goal accountability system.',
  },
  {
    id: 'experiments',
    name: 'Academic & Scientific Experiments',
    tag: 'Coursework & Labs',
    stack: 'TypeScript · JavaScript · Python · Web',
    note: 'Hospital Appointment Booking, Chemical Inventory, Mole Calculator, Projectile Motion Simulator, and Complex Number Calculator.',
  },
];

export default function GitHubWindow() {
  const openItem = useDesktopStore((s) => s.openItem);

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[16px] py-[14px] text-[13px] text-[#1d1d1f]">
      {/* Profile Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-[12px] border-b border-black/[0.09]">
        <div className="flex items-center gap-[12px]">
          <img
            src="/assets/optimized/github.webp"
            onError={(e) => {
              e.currentTarget.src = '/assets/GITHUB.jpg';
            }}
            alt="GitHub"
            className="h-[44px] w-[76px] shrink-0 rounded-[2px] object-cover shadow-sm"
          />
          <div>
            <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">GitHub — @rishavo01</h3>
            <p className="text-[12px] text-[#55555a]">
              Public repositories, selected software work &amp; open-source contributions
            </p>
          </div>
        </div>

        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[5px] rounded-[4px] bg-[#181717] px-[10px] py-[5px] text-[11.5px] font-semibold text-white transition-colors hover:bg-[#2d2d30]"
        >
          <Github className="h-[13px] w-[13px]" />
          <span>View Profile</span>
          <ExternalLink className="h-[11px] w-[11px]" />
        </a>
      </div>

      {/* Public Repositories */}
      <section className="mt-[12px]">
        <div className="mb-[6px] flex items-center gap-[6px] text-[11px] font-bold uppercase tracking-wider text-[#6e6e73]">
          <FolderGit2 className="h-[13px] w-[13px]" />
          <span>Verified Public Repository</span>
        </div>

        <div className="space-y-[8px]">
          {VERIFIED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-[2px] bg-white px-[14px] py-[11px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#fafaf8]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-[6px]">
                  <span className="text-[13.5px] font-bold text-[#0a60ff]">
                    rishavo01/{repo.name}
                  </span>
                  <ExternalLink className="h-[11px] w-[11px] text-[#8e8e93]" />
                </div>
                <span
                  style={{ fontFamily: 'var(--font-mono)' }}
                  className="text-[10.5px] text-[#6e6e73]"
                >
                  {repo.visibility}
                </span>
              </div>
              <p className="mt-[5px] text-[12px] leading-[1.55] text-[#3a3a3c]">
                {repo.summary}
              </p>
              <div
                style={{ fontFamily: 'var(--font-mono)' }}
                className="mt-[6px] text-[11px] text-[#6e6e73]"
              >
                {repo.language}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Selected Engineering Work */}
      <section className="mt-[14px]">
        <div className="mb-[6px] flex items-center gap-[6px] text-[11px] font-bold uppercase tracking-wider text-[#6e6e73]">
          <GitBranch className="h-[13px] w-[13px]" />
          <span>Selected Projects &amp; Systems</span>
        </div>

        <div className="space-y-[7px]">
          {SELECTED_ENGINEERING.map((proj) => (
            <div
              key={proj.id}
              className="rounded-[2px] bg-white px-[14px] py-[10px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-[8px]">
                  <h4 className="text-[13px] font-bold text-[#1d1d1f]">{proj.name}</h4>
                  <span className="rounded-[3px] bg-[#f4f4f2] px-[6px] py-[1px] text-[10.5px] font-semibold text-[#55555a]">
                    {proj.tag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openItem(proj.id)}
                  className="inline-flex items-center gap-[3px] text-[11.5px] font-semibold text-[#0a60ff] hover:underline cursor-pointer"
                >
                  <span>Open App</span>
                  <ArrowUpRight className="h-[12px] w-[12px]" />
                </button>
              </div>
              <p className="mt-[4px] text-[12px] leading-[1.5] text-[#3a3a3c]">{proj.note}</p>
              <div
                style={{ fontFamily: 'var(--font-mono)' }}
                className="mt-[5px] text-[10.5px] text-[#6e6e73]"
              >
                {proj.stack}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Open-source & activity note (honest, zero fabricated stats) */}
      <div className="mt-[12px] rounded-[2px] bg-white px-[14px] py-[10px] text-[12px] leading-[1.55] text-[#48484a] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06)]">
        <strong className="text-[#1d1d1f]">Open Source &amp; Activity:</strong> Much of my daily engineering happens inside private commercial repositories for MeroPharma and Inspired IT Services clients, alongside public releases and educational projects shared on{' '}
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#0a60ff] hover:underline"
        >
          github.com/rishavo01
        </a>
        .
      </div>
    </div>
  );
}
