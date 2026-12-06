import { geoGraticule, geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import world from "world-atlas/countries-110m.json";
import { originRoutes, origins } from "@/lib/content";

const W = 800;
const H = 660;

// 伺服器端算好投影與路徑，前端只拿到純 SVG
const projection = geoMercator()
  .fitExtent(
    [
      [24, 24],
      [W - 24, H - 24],
    ],
    {
      type: "MultiPoint",
      coordinates: [
        [-124, -1],
        [-58, 47],
      ],
    },
  )
  .clipExtent([
    [0, 0],
    [W, H],
  ]);
const path = geoPath(projection);

const topo = world as unknown as Topology;
const countries = feature(
  topo,
  topo.objects.countries as GeometryCollection,
) as FeatureCollection;
const landPaths = countries.features
  .map((f) => path(f))
  .filter((d): d is string => !!d && d.length > 0);
const graticulePath = path(geoGraticule().step([10, 10])()) ?? "";

type Stop = (typeof origins)[number];
const stops = Object.fromEntries(
  origins.map((o) => {
    const [x, y] = projection(o.coord as unknown as [number, number])!;
    return [o.id, { ...o, x, y }];
  }),
) as Record<Stop["id"], Stop & { x: number; y: number }>;

// 兩點之間畫一條往外彎的弧線
// 每條路線的彎曲程度（正值往西彎、負值往東彎），避免線條互相交疊
const bends: Record<string, number> = {
  AB: 0.25,
  BD: -0.32,
  CD: 0.22,
  DE: 0.5,
  DF: 0.18,
};

function arc(from: Stop["id"], to: Stop["id"]) {
  const a = stops[from];
  const b = stops[to];
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const bend = bends[`${from}${to}`] ?? 0.22;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

// 標籤擺放：[dx, dy, 對齊]
const labelPos: Record<Stop["id"], [number, number, "start" | "end"]> = {
  A: [-12, 30, "end"],
  B: [-16, -8, "end"],
  C: [16, 4, "start"],
  D: [16, 4, "start"],
  E: [16, 4, "start"],
  F: [-16, 4, "end"],
};

// 滑過右側清單時，點亮地圖上對應的地點與路線
const hoverCss = origins
  .map(
    ({ id }) =>
      `.origin-map:has([data-stop="${id}"]:hover) [data-pin="${id}"] .pin-dot{r:9;fill:#fff}` +
      `.origin-map:has([data-stop="${id}"]:hover) [data-route~="${id}"]{stroke-opacity:1;stroke-width:2.5}`,
  )
  .join("");

export default function OriginMap() {
  return (
    <div className="origin-map grid gap-8 lg:grid-cols-12">
      <style>{hoverCss}</style>

      <figure className="glass glass-shine relative overflow-hidden rounded-[2rem] lg:sticky lg:top-28 lg:col-span-8 lg:self-start">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full"
          role="img"
          aria-label="Salsa 的傳播路線地圖：從古巴東部、哈瓦那，經波多黎各移民匯集到紐約，再傳到哥倫比亞卡利與洛杉磯"
        >
          <defs>
            <radialGradient id="sea" cx="62%" cy="55%" r="70%">
              <stop offset="0%" stopColor="#3d0811" stopOpacity=".55" />
              <stop offset="100%" stopColor="#0a0507" stopOpacity="0" />
            </radialGradient>
            <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill="#ff3b4a" />
            </marker>
          </defs>

          <rect width={W} height={H} fill="url(#sea)" />
          <path
            d={graticulePath}
            fill="none"
            stroke="#f4e8e2"
            strokeOpacity=".06"
          />
          <g fill="#1d0c10" stroke="#ff3b4a" strokeOpacity=".22" strokeWidth=".7">
            {landPaths.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* 路線 */}
          <g fill="none" filter="url(#route-glow)">
            {originRoutes.map(([from, to], i) => {
              const d = arc(from, to);
              const id = `route-${from}${to}`;
              return (
                <g key={id}>
                  <path
                    id={id}
                    d={d}
                    data-route={`${from} ${to}`}
                    className="route-flow transition-all duration-300"
                    stroke="#ff3b4a"
                    strokeOpacity=".7"
                    strokeWidth="1.6"
                    strokeDasharray="5 7"
                    markerEnd="url(#arrow)"
                  />
                  <circle r="3.5" fill="#fff" className="motion-dot">
                    <animateMotion
                      dur="3.2s"
                      begin={`${i * 0.6}s`}
                      repeatCount="indefinite"
                      keyPoints="0;1"
                      keyTimes="0;1"
                      calcMode="linear"
                    >
                      <mpath href={`#${id}`} />
                    </animateMotion>
                  </circle>
                </g>
              );
            })}
          </g>

          {/* 地點 */}
          {origins.map(({ id, place, en }) => {
            const s = stops[id];
            const [dx, dy, anchor] = labelPos[id];
            return (
              <g key={id} data-pin={id}>
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="14"
                  fill="#ff3b4a"
                  fillOpacity=".25"
                  className="pin-pulse"
                />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r="6"
                  fill="#ff3b4a"
                  className="pin-dot map-dot transition-all duration-300"
                />
                <g transform={`translate(${s.x + dx} ${s.y + dy})`}>
                  <text
                    className="map-zh"
                    textAnchor={anchor}
                    fontSize="17"
                    fontWeight="900"
                    fill="#f4e8e2"
                    style={{ fontFamily: "var(--font-noto-serif-tc), serif" }}
                  >
                    <tspan fill="#ff3b4a">{id}</tspan>
                    <tspan className="map-place"> {place}</tspan>
                  </text>
                  <text
                    className="map-en"
                    y="16"
                    textAnchor={anchor}
                    fontSize="12"
                    fill="#f4e8e2"
                    fillOpacity=".5"
                    fontStyle="italic"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {en}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
        <figcaption className="absolute bottom-4 left-5 font-display text-sm text-bone/40 italic">
          Ruta de la salsa · 傳播路線
        </figcaption>
      </figure>

      <ol className="space-y-1 lg:col-span-4">
        {origins.map((o) => (
          <li
            key={o.id}
            data-stop={o.id}
            className="group cursor-default rounded-2xl border border-transparent p-4 transition hover:border-ember/30 hover:bg-blood/10"
          >
            <div className="flex items-baseline gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ember font-display text-base font-semibold text-ember transition group-hover:bg-ember group-hover:text-night">
                {o.id}
              </span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-serif text-lg font-black">{o.place}</span>
                  <span className="font-display text-sm text-ember italic">{o.era}</span>
                </p>
                <p className="mt-0.5 text-sm font-bold text-bone/80">{o.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-bone/55">{o.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
