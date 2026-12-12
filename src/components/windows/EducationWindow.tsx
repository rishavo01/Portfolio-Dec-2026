import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../../data/appsData';

export default function EducationWindow() {
  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[16px] py-[14px] text-[13px] text-[#1d1d1f]">
      {/* Record Header */}
      <div className="flex items-center justify-between gap-3 pb-[10px] border-b border-black/[0.09]">
        <div className="flex items-center gap-[12px]">
          <img
            src={encodeURI('/assets/EDUCATION.webp')}
            onError={(e) => {
              e.currentTarget.src = encodeURI('/assets/EDUCATION.jpg');
            }}
            alt="Education"
            className="h-[44px] w-[48px] shrink-0 rounded-[2px] object-cover shadow-sm"
          />
          <div>
            <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">Education</h3>
            <p className="text-[12px] text-[#55555a]">{EDUCATION_DATA.currentTrack}</p>
          </div>
        </div>
        <GraduationCap className="h-[18px] w-[18px] text-[#48484a] shrink-0" />
      </div>

      {/* Schools */}
      <div className="mt-[12px] space-y-[10px]">
        {EDUCATION_DATA.schools.map((school) => (
          <section
            key={school.name}
            className="rounded-[2px] bg-white px-[14px] py-[12px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h4 className="text-[14px] font-bold text-[#1d1d1f]">{school.name}</h4>
                <div className="text-[12px] font-semibold text-[#48484a]">
                  {school.program}
                </div>
              </div>
              <span
                style={{ fontFamily: 'var(--font-mono)' }}
                className="rounded-[3px] bg-[#f4f4f2] px-[7px] py-[1.5px] text-[10.5px] font-semibold text-[#6e6e73]"
              >
                {school.status}
              </span>
            </div>

            <ul className="mt-[8px] space-y-[4px] pl-[15px] list-disc text-[12px] leading-[1.55] text-[#48484a]">
              {school.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Academic Award */}
      <div className="mt-[10px] rounded-[2px] bg-white px-[14px] py-[11px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-[7px] text-[12px] font-bold uppercase tracking-wide text-[#1d1d1f]">
          <Award className="h-[14px] w-[14px] text-[#d99b00]" />
          <span>Academic Honor</span>
        </div>
        {EDUCATION_DATA.honors.map((honor) => (
          <div key={honor.title} className="mt-[6px]">
            <div className="text-[13px] font-bold text-[#1d1d1f]">{honor.title}</div>
            <p className="mt-[2px] text-[12px] leading-[1.5] text-[#48484a]">
              {honor.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Academic Programming Projects */}
      <div className="mt-[10px] rounded-[2px] bg-white px-[14px] py-[11px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]">
        <div className="text-[11.5px] font-bold uppercase tracking-wide text-[#48484a]">
          Academic Programming Projects
        </div>
        <ul className="mt-[6px] space-y-[3px] pl-[15px] list-disc text-[12px] leading-[1.5] text-[#48484a]">
          {EDUCATION_DATA.academicProjects.map((proj) => (
            <li key={proj}>{proj}</li>
          ))}
        </ul>
      </div>

      {/* Next Direction */}
      <div className="mt-[10px] rounded-[2px] border-l-2 border-[#0a60ff] bg-white px-[14px] py-[10px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06)]">
        <div
          style={{ fontFamily: 'var(--font-mono)' }}
          className="text-[10.5px] font-semibold uppercase tracking-wider text-[#0a60ff]"
        >
          Next Step · {EDUCATION_DATA.nextDirection}
        </div>
        <p className="mt-[4px] text-[12.5px] leading-[1.55] text-[#3a3a3c]">
          {EDUCATION_DATA.futureGoal}
        </p>
      </div>
    </div>
  );
}
