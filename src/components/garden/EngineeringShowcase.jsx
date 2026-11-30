import { useState } from 'react';

/* ── Data ──────────────────────────────────────────────────────────────── */
const HIGHLIGHTS = [
  {
    id: 'routing',
    icon: 'route',
    iconColor: 'text-accent-pink',
    label: '01 // ROUTING',
    title: 'API Gateway & Routing',
    summary: 'Reverse-proxy layer accepting inbound HTTP requests and forwarding them to registered downstream services based on configurable route rules.',
    detail: 'Each route is defined with a target URL and optional path prefix. The gateway resolves the downstream host, rewrites the path, streams the request body, and pipes the response back — with full header forwarding. Routes are registered in-memory and hot-reload on config change.',
  },
  {
    id: 'lb',
    icon: 'balance',
    iconColor: 'text-accent-cyan',
    label: '02 // LOAD BALANCING',
    title: 'Round-Robin Load Balancing',
    summary: 'Distributes incoming requests evenly across a pool of service instances using a weighted 80/10/10 round-robin strategy across CLOSED, OPEN, and HALF_OPEN circuit states.',
    detail: 'Each service registration includes a list of backend instances. The balancer increments an atomic counter per route on every request and selects the instance at index (counter mod pool size), skipping instances whose circuit breaker is in OPEN state.',
  },
  {
    id: 'resilience',
    icon: 'shield',
    iconColor: 'text-[#C084FC]',
    label: '03 // RESILIENCE',
    title: 'Circuit Breakers & Fault Tolerance',
    summary: 'Per-instance circuit breakers transition through CLOSED → OPEN → HALF_OPEN states. Unhealthy instances are removed from rotation automatically with exponential-backoff retry.',
    detail: 'A configurable failure-threshold tracks consecutive errors per instance. After n failures the circuit opens and the instance is bypassed for a cooldown window. After the window, one probe request is forwarded (HALF_OPEN). Success closes the circuit; failure restarts the timer. Jitter prevents thundering-herd retries.',
  },
  {
    id: 'observability',
    icon: 'monitoring',
    iconColor: 'text-accent-pink',
    label: '04 // OBSERVABILITY',
    title: 'Prometheus & Grafana Metrics',
    summary: 'Exposes a /metrics endpoint in Prometheus exposition format. Each request increments labeled counters for route, status code, and instance. Latency histograms are recorded per route.',
    detail: 'The metrics server runs on a separate port from the gateway. Labels include route_id, upstream_host, http_status, and circuit_state. A pre-built Grafana dashboard JSON is included in the repo — import it against a local Prometheus scrape target to get request rate, error rate, and p99 latency panels instantly.',
  },
];

const ARCH_NODES = [
  { id: 'client', label: 'Client', sub: 'INBOUND HTTP', x: 28, y: 110, color: '#C084FC', stroke: '#E9D5FF', desc: 'Inbound HTTP request originating from browser or external API consumer' },
  { id: 'gateway', label: 'GateFlow', sub: 'API GATEWAY', x: 226, y: 110, color: '#F43F5E', stroke: '#FDA4AF', desc: 'API Gateway core — path rewriting, route mapping, request streaming and authentication' },
  { id: 'lb', label: 'Load Balancer', sub: 'ROUND-ROBIN', x: 428, y: 110, color: '#E879F9', stroke: '#F5D0FE', desc: 'Stateful round-robin selector — routes healthy requests, skips OPEN circuit breakers' },
  { id: 'svc1', label: 'Service A', sub: 'HEALTHY · 80%', x: 654, y: 26, color: '#A855F7', stroke: '#D8B4FE', desc: 'Primary healthy downstream microservice instance receiving majority traffic' },
  { id: 'svc2', label: 'Service B', sub: 'HEALTHY · 10%', x: 654, y: 110, color: '#C084FC', stroke: '#F3E8FF', desc: 'Secondary active downstream microservice instance maintaining high availability' },
  { id: 'svc3', label: 'Service C ✕', sub: 'OPEN CIRCUIT', x: 654, y: 194, color: '#816B99', stroke: '#FB7185', desc: 'Degraded instance with circuit breaker in OPEN state — bypassed automatically by balancer' },
  { id: 'metrics', label: 'Prometheus', sub: 'METRICS SCRAPE', x: 428, y: 266, color: '#F472B6', stroke: '#FBCFE8', desc: 'Exposition endpoint scraping request throughput, latency histograms and error rates' },
  { id: 'grafana', label: 'Grafana', sub: 'LIVE DASHBOARD', x: 654, y: 266, color: '#E066FF', stroke: '#F5D0FE', desc: 'Visual observability dashboard displaying real-time p95/p99 latency and health graphs' },
];

const ARCH_EDGES = [
  { from: 'client', to: 'gateway', x1: 164, y1: 134, x2: 226, y2: 134, label: 'HTTP / IN' },
  { from: 'gateway', to: 'lb', x1: 362, y1: 134, x2: 428, y2: 134, label: 'ROUTE' },
  { from: 'lb', to: 'svc1', x1: 564, y1: 122, x2: 654, y2: 50, label: 'FORWARD' },
  { from: 'lb', to: 'svc2', x1: 564, y1: 134, x2: 654, y2: 134, label: 'FORWARD' },
  { from: 'lb', to: 'svc3', x1: 564, y1: 146, x2: 654, y2: 218, dashed: true, label: 'BYPASS (OPEN)' },
  { from: 'gateway', to: 'metrics', x1: 295, y1: 158, x2: 428, y2: 290, label: 'SCRAPE' },
  { from: 'metrics', to: 'grafana', x1: 564, y1: 290, x2: 654, y2: 290, label: 'PROMQL' },
];

/* ── Architecture Diagram ───────────────────────────────────────────────── */
function ArchDiagram() {
  const [hovered, setHovered] = useState(null);
  const hNode = ARCH_NODES.find(n => n.id === hovered);

  return (
    <div className="relative w-full overflow-x-auto">
      <svg
        viewBox="0 0 820 340"
        className="w-full max-w-5xl mx-auto"
        style={{ minWidth: 620, height: 'auto' }}
        aria-label="GateFlow architecture request pipeline"
      >
        <defs>
          {/* Arrow markers */}
          <marker id="arr-standard" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L0,6.5 L7,3.5 Z" fill="#A855F7" />
          </marker>
          <marker id="arr-dashed" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0.5 L0,6.5 L7,3.5 Z" fill="#FB7185" />
          </marker>
          {/* Glow filter */}
          <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {ARCH_EDGES.map((e, i) => {
          const midX = (e.x1 + e.x2) / 2;
          const midY = (e.y1 + e.y2) / 2;
          return (
            <g key={i}>
              <line
                x1={e.x1}
                y1={e.y1}
                x2={e.x2}
                y2={e.y2}
                stroke={e.dashed ? '#FB7185' : '#8B5CF6'}
                strokeWidth={e.dashed ? 1.8 : 2.2}
                strokeDasharray={e.dashed ? '6,5' : undefined}
                markerEnd={e.dashed ? 'url(#arr-dashed)' : 'url(#arr-standard)'}
                opacity={0.88}
              />
              {e.label && (
                <g transform={`translate(${midX},${midY - 7})`}>
                  <rect
                    x={-34}
                    y={-9}
                    width={68}
                    height={15}
                    rx={3}
                    fill="#15082E"
                    stroke={e.dashed ? '#FB7185' : '#6D389E'}
                    strokeWidth={0.8}
                    opacity={0.95}
                  />
                  <text
                    x={0}
                    y={2}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill={e.dashed ? '#FDA4AF' : '#E9D5FF'}
                    fontFamily="monospace"
                    fontWeight="bold"
                    letterSpacing="0.4"
                  >
                    {e.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {ARCH_NODES.map(n => {
          const isHov = hovered === n.id;
          return (
            <g
              key={n.id}
              transform={`translate(${n.x},${n.y})`}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer' }}
              filter={isHov ? 'url(#nodeGlow)' : undefined}
            >
              {/* Outer Card Frame */}
              <rect
                x={0}
                y={0}
                width={136}
                height={48}
                rx={6}
                fill={isHov ? n.color : '#1A0D36'}
                stroke={isHov ? '#FFFFFF' : n.stroke}
                strokeWidth={isHov ? 2.2 : 1.6}
                transition="all 0.15s ease"
              />

              {/* Sub-label / Role pill */}
              <text
                x={68}
                y={18}
                textAnchor="middle"
                fontSize="8.5"
                fill={isHov ? 'rgba(255,255,255,0.92)' : n.color}
                fontFamily="monospace"
                fontWeight="bold"
                letterSpacing="0.5"
              >
                {n.sub}
              </text>

              {/* Primary Node Name */}
              <text
                x={68}
                y={36}
                textAnchor="middle"
                fontSize="12.5"
                fill={isHov ? '#FFFFFF' : '#F8F5FF'}
                fontFamily="monospace"
                fontWeight="bold"
                letterSpacing="0.3"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Hover tooltip */}
      <div className="mt-4 mx-auto max-w-xl px-4 py-3 rounded bg-[#160B30] border border-[#6D389E]/60 text-center shadow-[0_4px_16px_rgba(0,0,0,0.5)] min-h-[64px] flex flex-col justify-center transition-all">
        {hNode ? (
          <>
            <span className="font-label text-sm font-bold tracking-wider uppercase text-accent-pink">
              {hNode.label} · {hNode.sub}
            </span>
            <p className="font-body text-sm sm:text-[14.5px] text-[#DDD4F2] mt-1 leading-relaxed">
              {hNode.desc}
            </p>
          </>
        ) : (
          <p className="font-body text-sm sm:text-[14px] text-[#A78BFA] italic">
            Hover over any component in the request pipeline to inspect its architectural responsibility.
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Main Section ───────────────────────────────────────────────────────── */
export default function EngineeringShowcase() {
  const [active, setActive] = useState(null);

  return (
    <section id="showcase" className="flex flex-col gap-gutter-lg scroll-mt-20">
      {/* Anchor alias to support legacy #garden links */}
      <div id="garden" className="scroll-mt-20" aria-hidden="true" />

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-accent-pink uppercase tracking-widest font-bold">
            SECTION 04 // SHOWCASE
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            GateFlow — Under the Hood
          </h2>
          <p className="font-body text-body-lg text-[#DDD4F2] max-w-2xl leading-relaxed">
            A custom-built API gateway implemented in Java and Spring Boot. Hover the architecture nodes for context, then explore each technical highlight.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <a
            href="https://github.com/nishthagupta09/GateFlow"
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container border border-accent-pink/50 font-label text-label-sm text-accent-pink uppercase hover:bg-accent-pink/10 transition-colors"
          >
            GateFlow REPO ↗
          </a>
          <a
            href="https://github.com/nishthagupta09"
            target="_blank"
            rel="noopener noreferrer"
            className="px-gutter-sm py-gutter-xs rounded-xs bg-surface-container border border-outline font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors"
          >
            GITHUB PROFILE ↗
          </a>
        </div>
      </header>

      {/* Architecture illustration */}
      <div className="rounded bg-gradient-to-br from-[#1E0F3D] via-[#14082C] to-[#0A041A] border-2 border-[#522E8A]/75 p-5 sm:p-7 md:p-8 shadow-[0_8px_32px_rgba(10,3,32,0.65)]">
        <div className="flex items-center gap-gutter-sm mb-gutter-md">
          <span className="w-2.5 h-2.5 bg-accent-pink rounded-xs animate-pulse shadow-[0_0_8px_#F472B6]" />
          <span className="font-label text-sm sm:text-[14px] text-on-surface uppercase font-bold tracking-wider">
            REQUEST FLOW — HOVER NODES TO INSPECT
          </span>
        </div>
        <ArchDiagram />
      </div>

      {/* Technical highlights grid (significantly increased typography & readability) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {HIGHLIGHTS.map(h => {
          const isOpen = active === h.id;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => setActive(isOpen ? null : h.id)}
              aria-expanded={isOpen}
              className={`text-left rounded bg-[#14082C] border p-5 sm:p-6 flex flex-col gap-3 transition-all duration-200 cursor-pointer
                ${isOpen
                  ? 'border-accent-pink/80 bg-[#1F0D3B] shadow-[0_0_24px_rgba(244,114,182,0.18)]'
                  : 'border-outline hover:border-primary/60 hover:bg-[#180A34]'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`material-symbols-outlined text-title-md sm:text-title-lg ${h.iconColor}`}>{h.icon}</span>
                  <span className="font-label text-[11.5px] sm:text-[12px] text-on-surface-variant uppercase tracking-widest font-bold">{h.label}</span>
                </div>
                <span className={`font-label text-[11px] sm:text-[11.5px] uppercase font-bold tracking-wider transition-colors ${isOpen ? 'text-accent-pink' : 'text-on-surface-variant'}`}>
                  {isOpen ? '▲ COLLAPSE' : '▼ EXPAND'}
                </span>
              </div>
              <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface leading-snug">{h.title}</h3>
              <p className="font-body text-[14.5px] sm:text-[15.5px] text-[#DDD4F2] leading-relaxed">{h.summary}</p>
              {isOpen && (
                <div className="font-body text-[14px] sm:text-[14.5px] text-[#D8B4FE] leading-relaxed border-t border-outline/70 pt-3 mt-1 space-y-2">
                  <p>{h.detail}</p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
