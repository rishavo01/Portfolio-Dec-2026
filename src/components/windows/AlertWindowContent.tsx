import { useDesktopStore } from '../../store/useDesktopStore';
import { DockIconSvg } from '../DockIcons';

interface AlertWindowContentProps {
  windowId: string;
}

export default function AlertWindowContent({ windowId }: AlertWindowContentProps) {
  const closeWindow = useDesktopStore((s) => s.closeWindow);

  return (
    <div className="bg-[#242426] px-[18px] pb-[16px] pt-[12px] text-white">
      <div className="flex items-start gap-[14px]">
        <div className="h-[44px] w-[44px] shrink-0">
          <DockIconSvg id="dock-alert" />
        </div>
        <div className="text-[12.5px] leading-[1.45] text-white/90">
          <p className="font-medium">
            Developer shipped to production on Friday at 11:59 PM. Shame he didn&apos;t push the backup branch.
          </p>
        </div>
      </div>

      <div className="mt-[16px] flex justify-end">
        <button
          type="button"
          onClick={() => closeWindow(windowId)}
          className="rounded-[6px] bg-[#2c64f6] px-[14px] py-[5px] text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#1f56e6] cursor-pointer"
        >
          Give up and ship anyway
        </button>
      </div>
    </div>
  );
}
