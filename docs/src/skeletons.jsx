// A placeholder shaped like each page, shown while moving between them.
import { Card, Skeleton } from "velune-ui";

const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));
const Title = () => <Skeleton width={210} height={38} />;
const Line = ({ w = "70%" }) => <Skeleton width={w} height={14} />;
const Pill = ({ w = "100%", h = 44 }) => <Skeleton width={w} height={h} />;
const Cards = ({ n, body = 70 }) => (
  <div className="grid">{many(n, (i) => <Card key={i}><Skeleton width="45%" height={18} /><Line w="80%" /><Skeleton height={body} /><Pill w={68} h={36} /></Card>)}</div>
);

const pages = {
  home: () => <div className="sk-hero"><Pill w={150} h={26} /><Skeleton width="min(520px, 90%)" height={72} /><Line w="min(440px, 80%)" /><div className="sk-row"><Pill w={150} /><Pill w={110} /></div><Pill w="min(280px, 90%)" h={48} /></div>,
  "#/components": () => <><Title /><Pill /><Line w={220} /><Skeleton width={130} height={26} /><Cards n={6} /></>,
  "#/icons": () => <><Title /><Line w={300} /><Pill /><div className="sk-picks">{many(4, (i) => <Pill key={i} h={48} />)}</div><div className="icon-grid">{many(30, (i) => <Skeleton key={i} height={84} />)}</div></>,
  "#/preview": () => <><Title /><Line /><Pill /><Cards n={6} body={130} /></>,
  "#/theme": () => <><Title /><Line /><div className="theme-grid">{many(2, (c) => <div className="theme-col" key={c}>{many(2, (i) => <Card key={i}><Skeleton width="40%" height={18} /><Pill /><Skeleton height={c ? 90 : 120} /></Card>)}</div>)}</div></>,
  "#/install": () => <><Title /><Cards n={3} body={90} /><div className="sk-row"><Pill w={190} /><Pill w={140} /></div></>,
  "#/changelog": () => <><Title />{many(3, (i) => <Card key={i} className="release"><Skeleton width={90} height={24} /><Line w={80} />{many(3, (k) => <Line key={k} w={`${90 - k * 12}%`} />)}</Card>)}</>,
};

export function PageSkeleton({ route, label }) {
  const Shape = pages[route] ?? pages.home;
  return (
    <div className="page page-loading" role="status" aria-label={label} data-shape={pages[route] ? route : "home"}>
      <div className="route-bar" />
      <Shape />
    </div>
  );
}
