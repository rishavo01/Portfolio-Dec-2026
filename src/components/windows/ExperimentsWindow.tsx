import { useState } from 'react';
import { ExternalLink, FlaskConical } from 'lucide-react';
import { EXPERIMENTS_DATA, EXPERIMENTS_EXPLORATION_NOTE } from '../../data/appsData';
import { PROFILE } from '../../data/desktopData';

export default function ExperimentsWindow() {
  const [selectedId, setSelectedId] = useState(EXPERIMENTS_DATA[0].id);
  const active =
    EXPERIMENTS_DATA.find((e) => e.id === selectedId) ?? EXPERIMENTS_DATA[0];

  return (
    <div className="flex h-full flex-col sm:flex-row bg-[#ececeb] text-[13px] text-[#1d1d1f]">
      {/* Master list */}
      <aside className="flex sm:w-[224px] shrink-0 flex-col border-b sm:border-b-0 sm:border-r border-black/[0.09] bg-[#f4f4f2]">
        <div className="flex items-center gap-[8px] border-b border-black/[0.08] px-[12px] py-[10px]">
          <img
            src={encodeURI('/assets/EXPERIMENTS.webp')}
            onError={(e) => {
              e.currentTarget.src = encodeURI('/assets/EXPERIMENTS.jpg');
            }}
            alt="Experiments"
            className="h-[30px] w-[30px] rounded-[2px] object-cover"
          />
          <div>
            <div className="text-[12.5px] font-bold text-[#1d1d1f]">Experiments</div>
            <div className="text-[10.5px] text-[#6e6e73]">Academic &amp; lab builds</div>
          </div>
        </div>

        <div className="macos-scroll flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:flex-1 divide-x sm:divide-x-0 sm:divide-y divide-black/[0.06]">
          {EXPERIMENTS_DATA.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-[185px] sm:w-full shrink-0 px-[12px] py-[9px] text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0a60ff] text-white'
                    : 'hover:bg-black/[0.04] text-[#1d1d1f]'
                }`}
              >
                <div className="truncate text-[12px] font-semibold">{item.title}</div>
                <div
                  className={`mt-[2px] truncate text-[10.5px] ${
                    isSelected ? 'text-white/80' : 'text-[#6e6e73]'
                  }`}
                >
                  {item.domain}
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Detail view + live interactive mini lab where applicable */}
      <div className="macos-scroll selectable-text flex-1 overflow-y-auto bg-white px-[18px] py-[15px]">
        <div className="flex items-center justify-between gap-2 pb-[8px] border-b border-black/[0.08]">
          <div>
            <span
              style={{ fontFamily: 'var(--font-mono)' }}
              className="text-[10.5px] uppercase tracking-wider text-[#6e6e73]"
            >
              {active.domain}
            </span>
            <h3 className="mt-[2px] text-[15.5px] font-bold text-[#1d1d1f]">
              {active.title}
            </h3>
          </div>
          <FlaskConical className="h-[17px] w-[17px] shrink-0 text-[#6e6e73]" />
        </div>

        <p className="mt-[10px] text-[13px] leading-[1.6] text-[#2c2c2e]">{active.summary}</p>
        <p className="mt-[8px] text-[12.5px] leading-[1.6] text-[#55555a]">{active.details}</p>

        <div className="mt-[12px] flex flex-wrap gap-[5px]">
          {active.concepts.map((c) => (
            <span
              key={c}
              className="rounded-[3px] border border-black/10 bg-[#f5f5f3] px-[8px] py-[2px] text-[11px] font-medium text-[#2c2c2e]"
            >
              {c}
            </span>
          ))}
        </div>

        {/* Interactive scientific mini-demos for calculator/simulator projects */}
        {active.widget === 'mole' && <MoleMiniWidget />}
        {active.widget === 'projectile' && <ProjectileMiniWidget />}
        {active.widget === 'complex' && <ComplexMiniWidget />}

        <div className="mt-[16px] rounded-[3px] border border-black/[0.08] bg-[#f7f7f5] px-[11px] py-[8px] text-[11.5px] leading-[1.5] text-[#55555a]">
          {EXPERIMENTS_EXPLORATION_NOTE}
        </div>

        <div className="mt-[12px] border-t border-black/[0.08] pt-[10px] flex items-center justify-between gap-2 text-[11.5px] text-[#6e6e73]">
          <span>Verified profile for published repositories:</span>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[4px] font-semibold text-[#0a60ff] hover:underline"
          >
            <span>github.com/rishavo01</span>
            <ExternalLink className="h-[11px] w-[11px]" />
          </a>
        </div>
      </div>
    </div>
  );
}

function MoleMiniWidget() {
  const [mass, setMass] = useState(18.015);
  const [molarMass, setMolarMass] = useState(18.015);
  const moles = molarMass > 0 ? mass / molarMass : 0;
  const particles = moles * 6.02214076e23;

  return (
    <div className="mt-[14px] rounded-[3px] border border-black/10 bg-[#fafaf8] p-[12px]">
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mb-[8px] text-[10.5px] font-semibold uppercase tracking-wider text-[#6e6e73]"
      >
        Interactive Mole Calculator (n = m / M)
      </div>
      <div className="grid grid-cols-2 gap-[8px]">
        <label className="text-[11.5px] text-[#3a3a3c]">
          Mass m (g)
          <input
            type="number"
            step="0.1"
            value={mass}
            onChange={(e) => setMass(Number(e.target.value) || 0)}
            className="mt-[3px] w-full rounded-[3px] border border-black/15 bg-white px-[8px] py-[4px] text-[12px] outline-none focus:border-[#0a60ff]"
          />
        </label>
        <label className="text-[11.5px] text-[#3a3a3c]">
          Molar Mass M (g/mol)
          <input
            type="number"
            step="0.1"
            min="0.001"
            value={molarMass}
            onChange={(e) => setMolarMass(Number(e.target.value) || 0)}
            className="mt-[3px] w-full rounded-[3px] border border-black/15 bg-white px-[8px] py-[4px] text-[12px] outline-none focus:border-[#0a60ff]"
          />
        </label>
      </div>
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mt-[10px] flex flex-wrap justify-between gap-2 border-t border-black/[0.07] pt-[8px] text-[11.5px] text-[#1d1d1f]"
      >
        <span>Moles (n): <strong>{moles.toFixed(4)} mol</strong></span>
        <span>Particles: <strong>{particles.toExponential(3)}</strong></span>
      </div>
    </div>
  );
}

function ProjectileMiniWidget() {
  const [speed, setSpeed] = useState(28);
  const [angle, setAngle] = useState(45);
  const g = 9.81;
  const rad = (angle * Math.PI) / 180;
  const vx = speed * Math.cos(rad);
  const vy = speed * Math.sin(rad);
  const flightTime = (2 * vy) / g;
  const maxHeight = (vy * vy) / (2 * g);
  const range = vx * flightTime;

  const scaleX = 280 / Math.max(range, 100);
  const scaleY = 95 / Math.max(maxHeight, 45);
  const pts: string[] = [];
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const t = (flightTime * i) / steps;
    const x = vx * t;
    const y = Math.max(0, vy * t - 0.5 * g * t * t);
    pts.push(`${(16 + x * scaleX).toFixed(1)},${(112 - y * scaleY).toFixed(1)}`);
  }

  return (
    <div className="mt-[14px] rounded-[3px] border border-black/10 bg-[#fafaf8] p-[12px]">
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mb-[8px] text-[10.5px] font-semibold uppercase tracking-wider text-[#6e6e73]"
      >
        Interactive Projectile Motion Simulator (g = 9.81 m/s²)
      </div>
      <div className="grid grid-cols-2 gap-[10px] text-[11.5px]">
        <label className="text-[#3a3a3c]">
          Velocity: <strong>{speed} m/s</strong>
          <input
            type="range"
            min="8"
            max="50"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="mt-[4px] w-full accent-[#0a60ff]"
          />
        </label>
        <label className="text-[#3a3a3c]">
          Angle: <strong>{angle}°</strong>
          <input
            type="range"
            min="10"
            max="85"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="mt-[4px] w-full accent-[#0a60ff]"
          />
        </label>
      </div>
      <svg viewBox="0 0 320 124" className="mt-[8px] w-full rounded-[2px] border border-black/[0.08] bg-white">
        <line x1="16" y1="112" x2="306" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        <line x1="16" y1="12" x2="16" y2="112" stroke="#cbd5e1" strokeWidth="1" />
        <polyline fill="none" stroke="#0a60ff" strokeWidth="2" points={pts.join(' ')} />
      </svg>
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mt-[6px] flex flex-wrap justify-between gap-2 text-[11px] text-[#1d1d1f]"
      >
        <span>Range: <strong>{range.toFixed(1)} m</strong></span>
        <span>Max H: <strong>{maxHeight.toFixed(1)} m</strong></span>
        <span>Time: <strong>{flightTime.toFixed(2)} s</strong></span>
      </div>
    </div>
  );
}

function ComplexMiniWidget() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [c, setC] = useState(1);
  const [d, setD] = useState(-2);
  const [op, setOp] = useState<'+' | '-' | '*'>('+');

  const resReal =
    op === '+' ? a + c : op === '-' ? a - c : a * c - b * d;
  const resImag =
    op === '+' ? b + d : op === '-' ? b - d : a * d + b * c;
  const mod = Math.hypot(resReal, resImag);

  return (
    <div className="mt-[14px] rounded-[3px] border border-black/10 bg-[#fafaf8] p-[12px]">
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mb-[8px] text-[10.5px] font-semibold uppercase tracking-wider text-[#6e6e73]"
      >
        Interactive Complex Number Evaluator
      </div>
      <div className="flex flex-wrap items-center gap-[6px] text-[12px]">
        <input
          type="number"
          value={a}
          onChange={(e) => setA(Number(e.target.value) || 0)}
          aria-label="z1 real part"
          className="w-[52px] rounded-[3px] border border-black/15 bg-white px-[6px] py-[3px]"
        />
        <span>+</span>
        <input
          type="number"
          value={b}
          onChange={(e) => setB(Number(e.target.value) || 0)}
          aria-label="z1 imaginary part"
          className="w-[52px] rounded-[3px] border border-black/15 bg-white px-[6px] py-[3px]"
        />
        <span>i</span>
        <select
          value={op}
          onChange={(e) => setOp(e.target.value as '+' | '-' | '*')}
          aria-label="Operation"
          className="mx-[2px] rounded-[3px] border border-black/15 bg-white px-[6px] py-[3px] font-semibold"
        >
          <option value="+">+</option>
          <option value="-">−</option>
          <option value="*">×</option>
        </select>
        <input
          type="number"
          value={c}
          onChange={(e) => setC(Number(e.target.value) || 0)}
          aria-label="z2 real part"
          className="w-[52px] rounded-[3px] border border-black/15 bg-white px-[6px] py-[3px]"
        />
        <span>+</span>
        <input
          type="number"
          value={d}
          onChange={(e) => setD(Number(e.target.value) || 0)}
          aria-label="z2 imaginary part"
          className="w-[52px] rounded-[3px] border border-black/15 bg-white px-[6px] py-[3px]"
        />
        <span>i</span>
      </div>
      <div
        style={{ fontFamily: 'var(--font-mono)' }}
        className="mt-[10px] flex flex-wrap justify-between gap-2 border-t border-black/[0.07] pt-[8px] text-[11.5px]"
      >
        <span>
          Result:{' '}
          <strong>
            {resReal} {resImag >= 0 ? '+' : '−'} {Math.abs(resImag)}i
          </strong>
        </span>
        <span>|z|: <strong>{mod.toFixed(3)}</strong></span>
      </div>
    </div>
  );
}
