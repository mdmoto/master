import { cn } from "@/lib/utils";

export function BrandMark({
  full = false,
  className,
}: {
  full?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center shrink-0">
        <span className="font-mono text-xs font-bold tracking-wider text-blue-300">
          TH
        </span>
      </div>
      {full && (
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight text-white">
            Thailand Market Twin
          </div>
          <div className="text-[10px] font-mono text-neutral-400 tracking-wide">
            ACADEMIC RESEARCH PROTOTYPE
          </div>
        </div>
      )}
    </div>
  );
}
