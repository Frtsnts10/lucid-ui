"use client";
import { useState, type ElementType, type ReactNode } from "react";
import { cx, Icon, zoom, type Size } from "./utils.js";
import { Card, IconButton } from "./basic.js";
import { Sheet } from "./overlay.js";
import { swapped, useFollowMove } from "./sections.js";

export type FilterOption = { value: string; label: ReactNode; count?: number };
type FilterBase = { label: string; options: FilterOption[]; size?: Size };
export type FilterChipsProps = FilterBase & (
  | { multiple?: false; value?: string; defaultValue?: string; onChange?: (value: string) => void }
  | { multiple: true; value?: string[]; defaultValue?: string[]; onChange?: (value: string[]) => void });

/** Choices you click; they wrap onto the next line. One at a time, or several with `multiple`. */
export function FilterChips(props: FilterChipsProps) {
  const [inner, setInner] = useState<string | string[] | undefined>(props.defaultValue);
  const value = props.value ?? inner;
  const picked = Array.isArray(value) ? value : value === undefined ? [] : [value];
  const pick = (v: string) => {
    const next = !props.multiple ? v : picked.includes(v) ? picked.filter((x) => x !== v) : [...picked, v];
    setInner(next);
    (props.onChange as ((value: string | string[]) => void) | undefined)?.(next);
  };
  return (
    <div className={cx("vl-filters", zoom(props.size))} role="group" aria-label={props.label}>
      {props.options.map((o) => (
        <button type="button" key={o.value} className="vl-glass" aria-pressed={picked.includes(o.value)} onClick={() => pick(o.value)}>
          {o.label}
          {o.count !== undefined && <small>{o.count}</small>}
        </button>
      ))}
    </div>
  );
}

export type SortableItem = { id: string | number; title: string; description?: ReactNode; thumbnail?: ReactNode; actions?: ReactNode };

/** A list you reorder with up and down buttons. */
export function SortableList<T extends SortableItem>({ label, items, onChange, upLabel = "Move up", downLabel = "Move down", size }:
  { label: string; items: T[]; onChange: (items: T[]) => void; upLabel?: string; downLabel?: string; size?: Size }) {
  const { root, follow } = useFollowMove<HTMLOListElement>();
  const move = (i: number, by: 1 | -1) => { follow(i + by, by); onChange(swapped(items, i, by)); };
  return (
    <ol ref={root} className={cx("vl-sortable", zoom(size))} aria-label={label}>
      {items.map((item, i) => (
        <li key={item.id} className="vl-glass">
          {item.thumbnail && <span className="vl-thumb">{item.thumbnail}</span>}
          <span className="vl-sort-text"><strong>{item.title}</strong>{item.description && <small>{item.description}</small>}</span>
          {item.actions && <span className="vl-sort-actions">{item.actions}</span>}
          <span className="vl-sort-move">
            <IconButton data-move size="sm" variant="ghost" label={`${upLabel}: ${item.title}`} disabled={i === 0} onClick={() => move(i, -1)}><Icon name="up" size={16} /></IconButton>
            <IconButton data-move size="sm" variant="ghost" label={`${downLabel}: ${item.title}`} disabled={i === items.length - 1} onClick={() => move(i, 1)}><Icon name="down" size={16} /></IconButton>
          </span>
        </li>
      ))}
    </ol>
  );
}

export type NavLink = { href: string; label: ReactNode; icon?: ReactNode; badge?: ReactNode };

/** `linkAs` takes a router link such as Next.js `Link`. */
function Links({ links, current, linkAs, onPick }: { links: NavLink[]; current?: string; linkAs?: ElementType; onPick?: () => void }) {
  const Tag: ElementType = linkAs ?? "a";
  return (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <Tag href={l.href} aria-current={l.href === current ? "page" : undefined} onClick={onPick}>{l.icon}<span>{l.label}</span>{l.badge}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** An admin menu. On a narrow screen it becomes one button that opens a drawer. */
export function AppSidebar({ label, groups, current, header, footer, linkAs, menuLabel = "Menu", closeLabel, size, className }:
  { label: string; groups: { label?: string; items: NavLink[] }[]; current?: string; header?: ReactNode; footer?: ReactNode; linkAs?: ElementType;
    menuLabel?: string; closeLabel?: string; size?: Size; className?: string }) {
  const [open, setOpen] = useState(false);
  const body = (
    <>
      {header && <div className="vl-side-head">{header}</div>}
      <nav aria-label={label}>
        {groups.map((g, i) => (
          <div key={g.label ?? i}>
            {g.label && <span className="vl-side-group">{g.label}</span>}
            <Links links={g.items} current={current} linkAs={linkAs} onPick={() => setOpen(false)} />
          </div>
        ))}
      </nav>
      {footer && <div className="vl-side-foot">{footer}</div>}
    </>
  );
  return (
    <div className={cx("vl-appsidebar", zoom(size), className)}>
      <IconButton className="vl-side-open" label={menuLabel} aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></IconButton>
      <aside className="vl-glass">{body}</aside>
      <Sheet side="left" open={open} onClose={() => setOpen(false)} ariaLabel={label} closeLabel={closeLabel}><div className="vl-side-drawer">{body}</div></Sheet>
    </div>
  );
}

/** The top bar of a website: logo, links, one call to action, and a drawer for them on a narrow screen. */
export function SiteNavbar({ logo, links, current, cta, linkAs, label = "Main", menuLabel = "Menu", closeLabel, className }:
  { logo: ReactNode; links: NavLink[]; current?: string; cta?: ReactNode; linkAs?: ElementType; label?: string; menuLabel?: string; closeLabel?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={cx("vl-glass vl-sitenav", className)}>
      <div>{logo}</div>
      <nav aria-label={label}><Links links={links} current={current} linkAs={linkAs} /></nav>
      {cta && <div className="vl-sitenav-cta">{cta}</div>}
      <IconButton className="vl-sitenav-open" variant="ghost" label={menuLabel} aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></IconButton>
      <Sheet side="right" open={open} onClose={() => setOpen(false)} ariaLabel={menuLabel} closeLabel={closeLabel}>
        <nav aria-label={label} className="vl-side-drawer"><Links links={links} current={current} linkAs={linkAs} onPick={() => setOpen(false)} />{cta}</nav>
      </Sheet>
    </header>
  );
}

export function Footer({ logo, description, links = [], copyright, linkAs, label = "Footer", className }:
  { logo?: ReactNode; description?: ReactNode; links?: NavLink[]; copyright?: ReactNode; linkAs?: ElementType; label?: string; className?: string }) {
  return (
    <footer className={cx("vl-footer", className)}>
      {(logo || description) && <div>{logo}{description && <p>{description}</p>}</div>}
      {links.length > 0 && <nav aria-label={label}><Links links={links} linkAs={linkAs} /></nav>}
      {copyright && <small>{copyright}</small>}
    </footer>
  );
}

export function ProductCard({ image, badge, title, description, price, originalPrice, actions, size, className }:
  { image?: ReactNode; badge?: ReactNode; title: ReactNode; description?: ReactNode; price?: ReactNode; /** Shown struck through. */ originalPrice?: ReactNode; actions?: ReactNode; size?: Size; className?: string }) {
  return (
    <Card size={size} className={cx("vl-shop", className)} media={image} heading={title} description={description} footer={actions}>
      {badge && <span className="vl-shop-badge">{badge}</span>}
      {price !== undefined && (
        <span className="vl-price"><b>{price}</b>{originalPrice !== undefined && <del>{originalPrice}</del>}</span>
      )}
    </Card>
  );
}

export function ServiceCard({ icon, title, description, features = [], action, size, className }:
  { icon?: ReactNode; title: ReactNode; description?: ReactNode; features?: ReactNode[]; action?: ReactNode; size?: Size; className?: string }) {
  return (
    <Card size={size} className={cx("vl-service", className)}>
      {icon && <span className="vl-service-icon">{icon}</span>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {features.length > 0 && <ul>{features.map((f, i) => <li key={i}><Icon name="check" size={16} />{f}</li>)}</ul>}
      {action && <div className="vl-card-footer">{action}</div>}
    </Card>
  );
}

/** A piece of work. With `href` the whole card is clickable, and the title names the link. */
export function WorkCard({ image, category, title, summary, href, linkAs, size, className }:
  { image?: ReactNode; category?: ReactNode; title: ReactNode; summary?: ReactNode; href?: string; linkAs?: ElementType; size?: Size; className?: string }) {
  const Tag: ElementType = linkAs ?? "a";
  return (
    <Card size={size} className={cx("vl-work", href && "vl-work-link", className)} media={image}
      heading={href ? <Tag href={href}>{title}</Tag> : title} description={summary}>
      {category && <span className="vl-eyebrow">{category}</span>}
    </Card>
  );
}

/** A dark invitation block, in light mode too. */
export function CtaBanner({ title, description, actions, className }:
  { title: ReactNode; description?: ReactNode; /** Usually two buttons. */ actions?: ReactNode; className?: string }) {
  return (
    <section data-theme="dark" className={cx("vl-cta", className)}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {actions && <div>{actions}</div>}
    </section>
  );
}
