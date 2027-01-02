// Shared by TimePicker and DateTimePicker; not part of the public API.
export const pad = (n: number) => String(n).padStart(2, "0");

export function timeColumns({ hour, minute, step, hourLabel, minuteLabel, onHour, onMinute, off }:
  { hour: string | undefined; minute: string | undefined; step: number; hourLabel: string; minuteLabel: string;
    onHour: (h: string) => void; onMinute: (m: string) => void; off?: (hour: number, minute?: number) => boolean }) {
  const by = Math.max(1, step);
  const column = (title: string, list: number[], chosen: string | undefined, pick: (v: string) => void, disabled?: (n: number) => boolean) => (
    <div role="group" aria-label={title}>
      {list.map((n) => <button type="button" key={n} disabled={disabled?.(n)} aria-pressed={pad(n) === chosen} onClick={() => pick(pad(n))}>{pad(n)}</button>)}
    </div>
  );
  return (
    <>
      {column(hourLabel, Array.from({ length: 24 }, (_, i) => i), hour, onHour, off && ((h) => off(h)))}
      {column(minuteLabel, Array.from({ length: Math.ceil(60 / by) }, (_, i) => i * by), minute, onMinute, off && ((m) => off(Number(hour ?? 0), m)))}
    </>
  );
}
