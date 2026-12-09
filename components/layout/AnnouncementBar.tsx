import { site } from '@/data/site';

export default function AnnouncementBar() {
  const [left, right] = site.announcement.split('|').map((s) => s.trim());
  return (
    <div className="bg-emerald text-ivory">
      <p className="container flex items-center justify-center gap-3 py-2.5 text-center text-[10px] uppercase tracking-label sm:text-[11px]">
        <span>{left}</span>
        {right && (
          <>
            <span aria-hidden className="h-3 w-px bg-gold" />
            <span>{right}</span>
          </>
        )}
      </p>
    </div>
  );
}
