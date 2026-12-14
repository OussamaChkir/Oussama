/** "// Label" on the left and a short note on the right, like "// TOUR DATES" in the reference. */
export function SectionHead({ label, aside, className = "" }: { label: string; aside?: string; className?: string }) {
  return (
    <div className={`flex items-start justify-between gap-6 ${className}`}>
      <p className="text-[13px] font-medium text-paper">{label}</p>
      {aside && <p className="label text-right font-medium text-paper">{aside}</p>}
    </div>
  );
}
