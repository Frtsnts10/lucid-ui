"use client";
import { useState, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";

export type Tone = "neutral" | "success" | "warning" | "danger";

export function Spinner({ label, variant = "ring", size }: { label?: string; variant?: "ring" | "dots" | "bars" | "pulse"; size?: Size }) {
  return (
    <span className={cx("vl-spinner", `vl-${variant}`, zoom(size))} role={label ? "status" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {(variant === "dots" || variant === "bars") && <><i /><i /><i /></>}
    </span>
  );
}

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "glass" | "primary" | "danger" | "ghost" | "outline" | "accent";
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function Button({ variant = "glass", size = "md", loading, fullWidth, leftIcon, rightIcon, className, children, disabled, type = "button", ...props }: ButtonProps) {
  return (
    <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || undefined}
      className={cx("vl-button", variant !== "ghost" && "vl-glass", `vl-${variant}`, `vl-${size}`, fullWidth && "vl-full", className)}>
      {loading ? <Spinner /> : leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}

export function IconButton({ label, className, children, ...props }: ButtonProps & { label: string }) {
  return <Button {...props} aria-label={label} title={label} className={cx("vl-icon", className)}>{children}</Button>;
}

type LinkLook = Pick<ButtonProps, "variant" | "size" | "fullWidth" | "leftIcon" | "rightIcon">;
/** `as` takes a router link such as Next.js `Link`; the other props are that component's own. */
export type LinkButtonProps<C extends ElementType = "a"> = LinkLook & { as?: C } & Omit<ComponentPropsWithoutRef<C>, keyof LinkLook | "as">;

/** Looks like a Button, is a link. */
export function LinkButton<C extends ElementType = "a">({ as, variant = "glass", size = "md", fullWidth, leftIcon, rightIcon, className, children, ...props }: LinkButtonProps<C>) {
  const Tag: ElementType = as ?? "a";
  return (
    <Tag {...props} className={cx("vl-button", variant !== "ghost" && "vl-glass", `vl-${variant}`, `vl-${size}`, fullWidth && "vl-full", className as string | undefined)}>
      {leftIcon}{children as ReactNode}{rightIcon}
    </Tag>
  );
}

export function IconLinkButton<C extends ElementType = "a">({ label, className, ...props }: LinkButtonProps<C> & { label: string }) {
  return <LinkButton {...(props as LinkButtonProps)} aria-label={label} title={label} className={cx("vl-icon", className as string | undefined)} />;
}

/** A link inside a sentence. */
export function TextLink<C extends ElementType = "a">({ as, leftIcon, rightIcon, className, children, ...props }:
  { as?: C; leftIcon?: ReactNode; rightIcon?: ReactNode } & Omit<ComponentPropsWithoutRef<C>, "as" | "leftIcon" | "rightIcon">) {
  const Tag: ElementType = as ?? "a";
  return <Tag {...props} className={cx("vl-link", className as string | undefined)}>{leftIcon}{children as ReactNode}{rightIcon}</Tag>;
}

/** Plain container, or a laid out card when given media, heading, description or footer.
 *  With href the whole card is one link, so keep buttons and other links out of it. */
export function Card({ variant = "glass", size = "md", layout = "vertical", media, heading, description, footer, href, className, children, ...props }:
  ComponentPropsWithoutRef<"div"> & {
    variant?: "glass" | "solid" | "outline" | "tint"; size?: Size; layout?: "vertical" | "horizontal";
    media?: ReactNode; heading?: ReactNode; description?: ReactNode; footer?: ReactNode; href?: string;
  }) {
  const Tag = (href ? "a" : "div") as "div";
  const laidOut = media || heading || description || footer;
  return (
    <Tag {...props} {...(href ? { href } : {})}
      className={cx("vl-card", `vl-card-${variant}`, variant !== "outline" && "vl-glass", `vl-card-${size}`, href && "vl-card-link", !!media && layout === "horizontal" && "vl-card-row", className)}>
      {media && <div className="vl-card-media">{media}</div>}
      {laidOut ? (
        <div className="vl-card-body">
          {heading && <strong className="vl-card-heading">{heading}</strong>}
          {description && <span className="vl-card-description">{description}</span>}
          {children}
          {footer && <div className="vl-card-footer">{footer}</div>}
        </div>
      ) : children}
    </Tag>
  );
}

export type BadgeTone = Tone | "info" | "accent";

export function Badge({ tone = "neutral", variant = "soft", size, uppercase, mono, className, children }:
  { tone?: BadgeTone; variant?: "soft" | "solid" | "outline"; size?: Size; uppercase?: boolean; mono?: boolean; className?: string; children: ReactNode }) {
  return <span className={cx("vl-badge", `vl-tone-${tone}`, `vl-${variant}`, zoom(size), uppercase && "vl-upper", mono && "vl-mono", className)}>{children}</span>;
}

export function Avatar({ name, src, size = "md", shape = "circle" }: { name: string; src?: string; size?: Size; shape?: "circle" | "square" }) {
  const [broken, setBroken] = useState<string>();
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <span className={cx("vl-avatar", `vl-${size}`, shape === "square" && "vl-square")} role="img" aria-label={name}>
      {src && broken !== src ? <img src={src} alt="" onError={() => setBroken(src)} /> : initials}
    </span>
  );
}

export function AvatarGroup({ people, max = 4, size, shape }: { people: { name: string; src?: string }[]; max?: number; size?: Size; shape?: "circle" | "square" }) {
  const rest = people.length - max;
  return (
    <span className={cx("vl-avatars", zoom(size))}>
      {people.slice(0, max).map((p, i) => <Avatar key={i} {...p} shape={shape} />)}
      {rest > 0 && <span className={cx("vl-avatar vl-md", shape === "square" && "vl-square")}>+{rest}</span>}
    </span>
  );
}

export function Chip({ children, onRemove, removeLabel = "Remove", variant = "glass", size }:
  { children: ReactNode; onRemove?: () => void; removeLabel?: string; variant?: "glass" | "solid" | "outline"; size?: Size }) {
  return (
    <span className={cx("vl-chip", variant !== "outline" && "vl-glass", `vl-${variant}`, zoom(size))}>
      {children}
      {onRemove && <button type="button" aria-label={removeLabel} onClick={onRemove}><Icon name="x" size={14} /></button>}
    </span>
  );
}

export function Alert({ tone = "neutral", variant = "accent", size, title, children }:
  { tone?: Tone; variant?: "accent" | "solid" | "outline"; size?: Size; title: string; children?: ReactNode }) {
  return (
    <div className={cx("vl-alert", variant !== "outline" && "vl-glass", `vl-tone-${tone}`, `vl-${variant}`, zoom(size))} role={tone === "danger" ? "alert" : "status"}>
      <strong>{title}</strong>
      {children && <div>{children}</div>}
    </div>
  );
}

export function EmptyState({ title, description, action, size }: { title: string; description?: string; action?: ReactNode; size?: Size }) {
  return (
    <div className={cx("vl-empty", zoom(size))}>
      <strong>{title}</strong>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

export function Skeleton({ width = "100%", height = 16, circle }: { width?: number | string; height?: number | string; circle?: boolean }) {
  return <span className="vl-skeleton" aria-hidden style={{ width: circle ? height : width, height, borderRadius: circle ? "50%" : undefined }} />;
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Leave out `value` when the amount of work is unknown. */
export function Progress({ value, label, variant = "bar", size }: { value?: number; label: string; variant?: "bar" | "striped" | "segmented"; size?: Size }) {
  const v = value === undefined ? undefined : clamp(value);
  return (
    <div className={cx("vl-progress", `vl-${variant}`, v === undefined && "vl-indeterminate", zoom(size))}
      role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <i style={v === undefined ? undefined : { transform: `scaleX(${v / 100})` }} />
    </div>
  );
}

const rings = { sm: 48, md: 72, lg: 104 };

export function CircularProgress({ value, label, size = "md", variant = "ring" }:
  { value?: number; label: string; size?: Size | number; variant?: "ring" | "gauge" }) {
  const v = value === undefined ? undefined : clamp(value);
  const px = typeof size === "number" ? size : rings[size];
  const sweep = variant === "gauge" ? 75 : 100; // the circle's length is 100
  return (
    <span className={cx("vl-ring", `vl-${variant}`, v === undefined && "vl-indeterminate")}
      role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} style={{ width: px, height: px, fontSize: px * 0.18 }}>
      <svg viewBox="0 0 36 36" aria-hidden>
        <circle cx="18" cy="18" r="15.9155" strokeDasharray={`${sweep} 100`} />
        <circle cx="18" cy="18" r="15.9155" strokeDasharray={`${((v ?? 25) * sweep) / 100} 100`} />
      </svg>
      {v !== undefined && <b>{Math.round(v)}%</b>}
    </span>
  );
}
