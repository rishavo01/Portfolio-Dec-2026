import { useEffect, useRef, useState } from 'react';
import { DESKTOP_ITEMS, NOTES_DATA, PROFILE } from '../../data/desktopData';
import { useDesktopStore } from '../../store/useDesktopStore';

interface TerminalEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: 'muted' | 'accent' | 'success' | 'error' | 'default' }[];
}

const KNOWN_COMMANDS = [
  'help',
  'about',
  'apps',
  'projects',
  'skills',
  'experience',
  'contact',
  'whoami',
  'ls',
  'open',
  'clear',
];

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 0,
    lines: [
      { text: `Last login: ${new Date().toDateString()} on ttys001`, tone: 'muted' },
      { text: `${PROFILE.name} — Interactive Portfolio Shell`, tone: 'accent' },
      { text: 'Type "help" to see available commands, or "open <project>" to launch a window.', tone: 'muted' },
    ],
  },
];

export default function TerminalWindowContent() {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(1);

  const openItem = useDesktopStore((s) => s.openItem);
  const openSystemWindow = useDesktopStore((s) => s.openSystemWindow);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((h) => [trimmed, ...h]);
    setHistoryIdx(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }

    let lines: TerminalEntry['lines'] = [];

    switch (cmd) {
      case 'help':
        lines = [
          { text: 'Available commands:', tone: 'accent' },
          { text: '  help             Show this command reference' },
          { text: '  whoami           Print identity & tagline' },
          { text: '  about            Short bio & focus areas' },
          { text: '  projects         List portfolio projects' },
          { text: '  apps             List all desktop applications' },
          { text: '  open <id>        Open any app or project (e.g. "open system-design")' },
          { text: '  skills           Display core technical stack' },
          { text: '  experience       Show experience timeline' },
          { text: '  contact          Show email & social channels' },
          { text: '  ls               List all desktop items' },
          { text: '  clear            Clear terminal output' },
        ];
        break;

      case 'whoami':
        lines = [
          { text: PROFILE.name, tone: 'success' },
          { text: `${PROFILE.role} · ${PROFILE.location}` },
          { text: PROFILE.tagline, tone: 'accent' },
        ];
        break;

      case 'about':
        lines = [
          { text: NOTES_DATA.about.intro },
          { text: `Tagline: ${PROFILE.tagline}`, tone: 'muted' },
        ];
        break;

      case 'apps': {
        lines = [
          { text: `Desktop Applications (${DESKTOP_ITEMS.length}) — run "open <id>":`, tone: 'accent' },
          ...DESKTOP_ITEMS.map((item) => ({
            text: `  ${item.id.padEnd(18, ' ')} ${item.title} — ${item.subtitle}`,
          })),
        ];
        break;
      }

      case 'projects': {
        const projectItems = DESKTOP_ITEMS.filter((i) => i.windowKind === 'project');
        lines = [
          { text: `Projects (${projectItems.length}) — run "open <id>" to inspect:`, tone: 'accent' },
          ...projectItems.map((p) => ({
            text: `  ${p.id.padEnd(16, ' ')} ${p.title} — ${p.subtitle}`,
          })),
        ];
        break;
      }

      case 'ls':
        lines = [
          {
            text: DESKTOP_ITEMS.map((i) => i.id).join('   '),
            tone: 'default',
          },
        ];
        break;

      case 'skills':
        lines = [
          { text: 'Core Stack (run "open tech-stack" to search all 18 engineering categories):', tone: 'accent' },
          ...NOTES_DATA.resume.items.map((s) => ({ text: `  • ${s}` })),
        ];
        break;

      case 'experience':
        lines = [
          { text: 'Experience & Education (run "open experience" or "open education" for full view):', tone: 'accent' },
          ...(NOTES_DATA.resume.sections ?? []).map((sec) => ({
            text: `  [${sec.period}] ${sec.title}`,
          })),
        ];
        break;

      case 'contact':
        lines = [
          { text: `Email:     ${PROFILE.email}`, tone: 'success' },
          { text: `GitHub:    ${PROFILE.socials.github}` },
          { text: `LinkedIn:  ${PROFILE.socials.linkedin}` },
          { text: `Instagram: ${PROFILE.socials.instagram}` },
          { text: `X:         ${PROFILE.socials.x}` },
        ];
        break;

      case 'open': {
        const target = args.join(' ').toLowerCase();
        if (!target) {
          lines = [{ text: 'Usage: open <project-id>  (e.g. open meropharma)', tone: 'error' }];
          break;
        }
        if (target === 'notes' || target === 'about') {
          openSystemWindow('notes', { notesTab: 'about' });
          lines = [{ text: 'Opened About Me window.', tone: 'success' }];
          break;
        }
        if (target === 'cv' || target === 'resume') {
          openItem('resume');
          lines = [{ text: 'Launching "My Résumé"...', tone: 'success' }];
          break;
        }
        if (target === 'github') {
          openItem('github-hub');
          lines = [{ text: 'Launching "GitHub"...', tone: 'success' }];
          break;
        }
        if (target === 'gallery' || target === 'photos') {
          openSystemWindow('gallery');
          lines = [{ text: 'Opened Gallery window.', tone: 'success' }];
          break;
        }
        const match = DESKTOP_ITEMS.find(
          (i) => i.id.toLowerCase() === target || i.title.toLowerCase().includes(target)
        );
        if (match) {
          openItem(match.id);
          lines = [{ text: `Launching "${match.title}"...`, tone: 'success' }];
        } else {
          lines = [
            { text: `open: "${target}" not found. Try "projects" or "ls".`, tone: 'error' },
          ];
        }
        break;
      }

      default:
        lines = [
          { text: `zsh: command not found: ${cmd}`, tone: 'error' },
          { text: 'Type "help" for supported commands.', tone: 'muted' },
        ];
    }

    setEntries((prev) => [
      ...prev,
      { id: nextIdRef.current++, command: trimmed, lines },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      setInput('');
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      if (val.startsWith('open ')) {
        const prefix = val.slice(5);
        const match = DESKTOP_ITEMS.find((i) => i.id.startsWith(prefix));
        if (match) setInput(`open ${match.id}`);
      } else {
        const match = KNOWN_COMMANDS.find((c) => c.startsWith(val));
        if (match) setInput(match);
      }
    }
  };

  const toneClass = (tone?: string) => {
    switch (tone) {
      case 'muted':
        return 'text-[#8e8e93]';
      case 'accent':
        return 'text-[#64d2ff]';
      case 'success':
        return 'text-[#30d158]';
      case 'error':
        return 'text-[#ff453a]';
      default:
        return 'text-[#f2f2f7]';
    }
  };

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
      style={{ fontFamily: 'var(--font-mono)' }}
      className="macos-scroll-dark selectable-text h-full overflow-y-auto bg-[#161618] px-[14px] py-[12px] text-[12.5px] leading-[1.55] text-[#f2f2f7] cursor-text"
    >
      {entries.map((entry) => (
        <div key={entry.id} className="mb-[10px]">
          {entry.command && (
            <div className="flex items-center gap-[6px]">
              <span className="text-[#30d158]">{PROFILE.handle}@macbook</span>
              <span className="text-[#64d2ff]">~</span>
              <span className="text-[#8e8e93]">%</span>
              <span className="text-white">{entry.command}</span>
            </div>
          )}
          <div className="mt-[2px] whitespace-pre-wrap break-words">
            {entry.lines.map((line, i) => (
              <div key={i} className={toneClass(line.tone)}>
                {line.text}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Active input line */}
      <div className="flex items-center gap-[6px]">
        <span className="shrink-0 text-[#30d158]">{PROFILE.handle}@macbook</span>
        <span className="shrink-0 text-[#64d2ff]">~</span>
        <span className="shrink-0 text-[#8e8e93]">%</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Terminal command input"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent text-white outline-none caret-[#30d158]"
        />
      </div>
    </div>
  );
}
