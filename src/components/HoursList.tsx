import { hours } from "../data/site";
import useOpenNow from "../hooks/useOpenNow";

export default function HoursList() {
  const { todayIndex, isOpen, status } = useOpenNow();

  return (
    <div>
      <div className="mb-5 flex items-center gap-2.5">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            isOpen
              ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
              : "bg-slate-600"
          }`}
        />
        <span
          className={`text-sm font-semibold ${
            isOpen ? "text-emerald-300" : "text-slate-400"
          }`}
        >
          {status}
        </span>
      </div>

      <ul className="divide-y divide-white/5">
        {hours.map((row) => {
          const isToday = row.day === todayIndex;
          return (
            <li
              key={row.label}
              className={`flex items-center justify-between gap-4 rounded-lg px-3 py-3 text-sm transition ${
                isToday ? "bg-accent/10 font-semibold text-white" : "text-slate-400"
              }`}
            >
              <span className="flex items-center gap-2">
                {row.label}
                {isToday && (
                  <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-glow">
                    Today
                  </span>
                )}
              </span>
              <span className={row.open ? "" : "text-slate-500"}>{row.display}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
