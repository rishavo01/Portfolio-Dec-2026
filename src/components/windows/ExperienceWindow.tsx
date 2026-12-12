import { EXPERIENCE_DATA } from '../../data/appsData';

export default function ExperienceWindow() {
  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[16px] py-[14px] text-[13px] text-[#1d1d1f]">
      {/* Header */}
      <div className="flex items-center gap-[12px] pb-[10px] border-b border-black/[0.09]">
        <img
          src={encodeURI('/assets/EXPERIENCE.webp')}
          onError={(e) => {
            e.currentTarget.src = encodeURI('/assets/EXPERIENCE.jpg');
          }}
          alt="Experience"
          className="h-[42px] w-[42px] shrink-0 rounded-[2px] object-cover shadow-sm"
        />
        <div>
          <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">Experience</h3>
          <p className="text-[12px] text-[#55555a]">
            Engineering, founding roles, technical leadership &amp; mentorship
          </p>
        </div>
      </div>

      {/* Professional timeline (no fabricated dates) */}
      <ol className="mt-[14px] space-y-[10px] pb-[8px]">
        {EXPERIENCE_DATA.map((item) => (
          <li
            key={item.id}
            className="rounded-[2px] bg-white px-[14px] py-[12px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="text-[13.5px] font-bold text-[#1d1d1f]">{item.role}</h4>
                <div className="text-[12px] font-semibold text-[#48484a]">
                  {item.organization}
                </div>
              </div>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className={`rounded-[3px] px-[7px] py-[1.5px] text-[10.5px] font-semibold ${
                  item.status === 'Current'
                    ? 'bg-[#eef4ff] text-[#0a45b5]'
                    : item.status === 'Ongoing'
                      ? 'bg-[#edf9f0] text-[#166534]'
                      : 'bg-[#f4f4f2] text-[#6e6e73]'
                }`}
              >
                {item.status}
              </span>
            </div>

            <p className="mt-[7px] text-[12.5px] leading-[1.55] text-[#3a3a3c]">
              {item.summary}
            </p>

            <ul className="mt-[7px] space-y-[3px] pl-[15px] list-disc text-[12px] leading-[1.5] text-[#55555a]">
              {item.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
