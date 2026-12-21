import type { SundayService } from "@stjohns/shared";
import { cn } from "@stjohns/ui";

interface SundayServiceListProps {
  services: SundayService[];
  showEndTime?: boolean;
  className?: string;
}

/**
 * Shared Sunday worship timetable used across Home, Plan Your Visit, and Weekly Programme.
 * Labels all four services alike with Sunday School on a secondary line (docs/16 #2).
 * TODO(TBC: Q-17): Lugbara Sunday School time displayed as 3:30 PM pending office confirmation.
 */
export function SundayServiceList({
  services,
  showEndTime = false,
  className,
}: SundayServiceListProps) {
  return (
    <ul className={cn("divide-y divide-border border-y border-border", className)}>
      {services.map((service) => (
        <li
          key={service.id}
          className="flex items-baseline justify-between gap-4 py-4"
        >
          <span className="shrink-0 text-[15px] font-semibold leading-[1.3] text-foreground tabular-nums">
            {showEndTime ? `${service.startTime}–${service.endTime}` : service.startTime}
          </span>
          <div className="flex flex-col items-end text-right">
            <span className="text-[15px] font-semibold leading-[1.4] text-foreground">
              {service.label}
            </span>
            {service.sundaySchool ? (
              <span className="text-[14px] leading-[1.4] text-muted-foreground tabular-nums">
                {service.sundaySchool}
              </span>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
