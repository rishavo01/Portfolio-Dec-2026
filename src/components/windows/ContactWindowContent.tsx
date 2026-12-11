import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../../data/desktopData';
import { DockIconSvg } from '../DockIcons';

export default function ContactWindowContent() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
  };

  const links = [
    { label: 'GitHub', value: 'github.com/your-username', href: PROFILE.socials.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/your-username', href: PROFILE.socials.linkedin },
    { label: 'Instagram', value: '@your-username', href: PROFILE.socials.instagram },
    { label: 'X / Twitter', value: '@your-username', href: PROFILE.socials.x },
  ];

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[14px] py-[12px] text-[13px] text-[#1d1d1f]">
      <div className="flex items-center gap-[10px] pb-[10px]">
        <div className="h-[42px] w-[42px] shrink-0">
          <DockIconSvg id="dock-mail" />
        </div>
        <div>
          <h3 className="text-[14px] font-bold text-[#1d1d1f]">{PROFILE.name}</h3>
          <p className="text-[12.5px] font-medium text-[#3a3a3c]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="mb-[10px] h-[1px] w-full bg-black/[0.09]" />

      <div className="mb-[12px] rounded-[2px] bg-white px-[12px] py-[10px] text-[#48484a] leading-[1.5]">
        Open to software engineering, startup collaborations, and interactive web builds. Replace these placeholder handles in{' '}
        <code className="rounded bg-black/[0.06] px-1 py-0.5 text-[11.5px]">src/data/desktopData.ts</code>.
      </div>

      {/* Direct email bar */}
      <div className="mb-[10px] flex items-center justify-between gap-2 rounded-[6px] bg-white px-[12px] py-[9px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#8e8e93]">
            Email
          </div>
          <div className="truncate font-semibold text-[#1d1d1f]">{PROFILE.email}</div>
        </div>
        <div className="flex shrink-0 items-center gap-[6px]">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-[4px] rounded-[5px] bg-[#ececeb] px-[9px] py-[5px] text-[11.5px] font-semibold text-[#1d1d1f] hover:bg-[#dfdfd9] cursor-pointer"
          >
            {copied ? <Check className="h-[12px] w-[12px] text-[#27c93f]" /> : <Copy className="h-[12px] w-[12px]" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <a
            href={PROFILE.socials.mail}
            className="inline-flex items-center gap-[4px] rounded-[5px] bg-[#0a60ff] px-[10px] py-[5px] text-[11.5px] font-semibold text-white hover:bg-[#0050e0]"
          >
            <Mail className="h-[12px] w-[12px]" />
            <span>Compose</span>
          </a>
        </div>
      </div>

      {/* Social channels */}
      <div className="space-y-[6px]">
        {links.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-[6px] bg-white px-[12px] py-[8px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#f7f7f6]"
          >
            <div>
              <div className="text-[12.5px] font-semibold text-[#1d1d1f]">{item.label}</div>
              <div className="text-[11.5px] text-[#6e6e73]">{item.value}</div>
            </div>
            <ExternalLink className="h-[13px] w-[13px] text-[#8e8e93]" />
          </a>
        ))}
      </div>
    </div>
  );
}
