import { BEYOND_CODE_DATA } from '../../data/appsData';

export default function BeyondCodeWindow() {
  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#f9f8f5] px-[20px] py-[16px] text-[13px] text-[#1c1c1e]">
      {/* Header with exact uploaded image */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-[14px] pb-[14px] border-b border-black/10">
        <img
          src={encodeURI('/assets/BEYOND CODE.webp')}
          onError={(e) => {
            e.currentTarget.src = encodeURI('/assets/BEYOND CODE.jpg');
          }}
          alt="Beyond Code"
          className="h-[66px] w-[99px] shrink-0 rounded-[2px] object-cover shadow-sm"
        />
        <div>
          <div
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6e6e73]"
          >
            Community &amp; Education
          </div>
          <h3 className="mt-[2px] text-[16px] font-bold tracking-[-0.02em] text-[#111113]">
            {BEYOND_CODE_DATA.headline}
          </h3>
        </div>
      </div>

      <p className="mt-[12px] text-[13px] leading-[1.65] text-[#3a3a3c]">
        {BEYOND_CODE_DATA.intro}
      </p>

      <div className="mt-[14px] divide-y divide-black/[0.08]">
        {BEYOND_CODE_DATA.pillars.map((pillar, idx) => (
          <section key={idx} className="py-[12px]">
            <div className="flex items-baseline gap-[10px]">
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[11px] font-semibold text-[#8e8e93]"
              >
                0{idx + 1}
              </span>
              <h4 className="text-[13.5px] font-bold text-[#111113]">{pillar.title}</h4>
            </div>
            <p className="mt-[5px] pl-[24px] text-[12.5px] leading-[1.6] text-[#48484a]">
              {pillar.detail}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
