"use client";
import { useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx, Icon } from "./utils.js";

export type Size = "sm" | "md" | "lg";

export function Spinner({ label }: { label?: string }) {
  return <span className="lu-spinner" role={label ? "status" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "glass" | "primary" | "danger" | "ghost";
  size?: Size;
  loading?: boolean;
};

export function Button({ variant = "glass", size = "md", loading, className, children, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || undefined}
      className={cx("lu-button", variant !== "ghost" && "lu-glass", `lu-${variant}`, `lu-${size}`, className)}>
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function IconButton({ label, className, children, ...props }: ButtonProps & { label: string }) {
  return <Button {...props} aria-label={label} title={label} className={cx("lu-icon", className)}>{children}</Button>;
}

export function Card({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={cx("lu-glass lu-card", className)} />;
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning" | "danger"; children: ReactNode }) {
  return <span className={cx("lu-badge", `lu-tone-${tone}`)}>{children}</span>;
}

export function Avatar({ name, src, size = "md" }: { name: string; src?: string; size?: Size }) {
  const [broken, setBroken] = useState<string>();
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <span className={cx("lu-avatar", `lu-${size}`)} role="img" aria-label={name}>
      {src && broken !== src ? <img src={src} alt="" onError={() => setBroken(src)} /> : initials}
    </span>
  );
}

export function AvatarGroup({ people, max = 4 }: { people: { name: string; src?: string }[]; max?: number }) {
  const rest = people.length - max;
  return (
    <span className="lu-avatars">
      {people.slice(0, max).map((p, i) => <Avatar key={i} {...p} />)}
      {rest > 0 && <span className="lu-avatar lu-md">+{rest}</span>}
    </span>
  );
}

export function Chip({ children, onRemove, removeLabel = "Remove" }: { children: ReactNode; onRemove?: () => void; removeLabel?: string }) {
  return (
    <span className="lu-glass lu-chip">
      {children}
      {onRemove && <button type="button" aria-label={removeLabel} onClick={onRemove}><Icon name="x" size={14} /></button>}
    </span>
  );
}

export function Alert({ tone = "neutral", title, children }: { tone?: "neutral" | "success" | "warning" | "danger"; title: string; children?: ReactNode }) {
  return (
    <div className={cx("lu-glass lu-alert", `lu-tone-${tone}`)} role={tone === "danger" ? "alert" : "status"}>
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="lu-empty">
      <strong>{title}</strong>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

export function Skeleton({ width = "100%", height = 16, circle }: { width?: number | string; height?: number | string; circle?: boolean }) {
  return <span className="lu-skeleton" aria-hidden style={{ width: circle ? height : width, height, borderRadius: circle ? "50%" : undefined }} />;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

export function Progress({ value, label }: { value: number; label: string }) {
  const v = clamp(value);
  return (
    <div className="lu-progress" role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ transform: `scaleX(${v / 100})` }} />
    </div>
  );
}

export function CircularProgress({ value, label, size = 72 }: { value: number; label: string; size?: number }) {
  const v = clamp(value);
  return (
    <span className="lu-ring" role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" aria-hidden>
        <circle cx="18" cy="18" r="15.9155" />
        <circle cx="18" cy="18" r="15.9155" strokeDasharray={`${v} 100`} />
      </svg>
      <b>{Math.round(v)}%</b>
    </span>
  );
}
