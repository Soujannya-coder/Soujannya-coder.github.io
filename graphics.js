/**
 * Bespoke SVG architecture diagrams and visual banners for portfolio projects.
 */

export function getFlagshipDiagram(id) {
  if (id === 'multi-agent') {
    return `
      <svg viewBox="0 0 560 190" class="project-diagram" role="img" aria-label="Autonomous Multi-Agent Task Execution Architecture Diagram">
        <defs>
          <linearGradient id="grad-ma-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#818cf8" stop-opacity="0.12" />
          </linearGradient>
          <marker id="arrow-ma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
          <marker id="arrow-ma-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
        </defs>

        <!-- Background grid -->
        <rect width="560" height="190" rx="12" fill="rgba(15, 23, 42, 0.55)" stroke="rgba(148, 163, 184, 0.16)" />

        <!-- FastAPI Gateway -->
        <rect x="18" y="42" width="96" height="54" rx="10" fill="url(#grad-ma-1)" stroke="#38bdf8" stroke-opacity="0.6" />
        <text x="66" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">FastAPI</text>
        <text x="66" y="81" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">REST + Tools</text>

        <!-- Planner Agent -->
        <rect x="148" y="42" width="102" height="54" rx="10" fill="url(#grad-ma-1)" stroke="#818cf8" stroke-opacity="0.7" />
        <text x="199" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">Planner</text>
        <text x="199" y="81" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">Decompose</text>

        <!-- Executor Agent -->
        <rect x="284" y="42" width="104" height="54" rx="10" fill="url(#grad-ma-1)" stroke="#38bdf8" stroke-opacity="0.7" />
        <text x="336" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">Executor</text>
        <text x="336" y="81" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">Tool Calling</text>

        <!-- Validator Agent -->
        <rect x="422" y="42" width="116" height="54" rx="10" fill="url(#grad-ma-1)" stroke="#34d399" stroke-opacity="0.7" />
        <text x="480" y="65" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">Validator</text>
        <text x="480" y="81" text-anchor="middle" fill="#34d399" font-size="9.5" font-family="JetBrains Mono, monospace">Verify Output</text>

        <!-- Forward arrows -->
        <line x1="114" y1="69" x2="144" y2="69" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ma)" />
        <line x1="250" y1="69" x2="280" y2="69" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ma)" />
        <line x1="388" y1="69" x2="418" y2="69" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ma)" />

        <!-- Dynamic Re-Plan loop -->
        <path d="M 480 42 C 480 14, 199 14, 199 38" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arrow-ma-warn)" />
        <rect x="285" y="9" width="108" height="16" rx="4" fill="#0f172a" />
        <text x="339" y="20" text-anchor="middle" fill="#fbbf24" font-size="9" font-family="JetBrains Mono, monospace">Dynamic Re-Plan</text>

        <!-- MongoDB Persistent Memory -->
        <rect x="176" y="128" width="208" height="44" rx="10" fill="rgba(52, 211, 153, 0.1)" stroke="#34d399" stroke-opacity="0.55" />
        <text x="280" y="148" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">MongoDB Persistent Memory</text>
        <text x="280" y="163" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="JetBrains Mono, monospace">Stateful LangGraph Checkpoints</text>

        <!-- State connections -->
        <line x1="199" y1="96" x2="230" y2="126" stroke="#34d399" stroke-width="1.3" stroke-dasharray="3 3" />
        <line x1="336" y1="96" x2="310" y2="126" stroke="#34d399" stroke-width="1.3" stroke-dasharray="3 3" />
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 560 190" class="project-diagram" role="img" aria-label="ResolveAI RAG & Customer Support Architecture Diagram">
      <defs>
        <linearGradient id="grad-ra-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#818cf8" stop-opacity="0.12" />
        </linearGradient>
        <marker id="arrow-ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
        </marker>
      </defs>

      <rect width="560" height="190" rx="12" fill="rgba(15, 23, 42, 0.55)" stroke="rgba(148, 163, 184, 0.16)" />

      <!-- React + TS -->
      <rect x="18" y="34" width="104" height="56" rx="10" fill="url(#grad-ra-1)" stroke="#38bdf8" stroke-opacity="0.6" />
      <text x="70" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">React + TS</text>
      <text x="70" y="74" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">Support Portal</text>

      <!-- FastAPI -->
      <rect x="156" y="34" width="104" height="56" rx="10" fill="url(#grad-ra-1)" stroke="#818cf8" stroke-opacity="0.7" />
      <text x="208" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">FastAPI</text>
      <text x="208" y="74" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">Auth + Tickets</text>

      <!-- LangGraph RAG -->
      <rect x="294" y="34" width="114" height="56" rx="10" fill="url(#grad-ra-1)" stroke="#38bdf8" stroke-opacity="0.75" />
      <text x="351" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">LangGraph</text>
      <text x="351" y="74" text-anchor="middle" fill="#38bdf8" font-size="9.5" font-family="JetBrains Mono, monospace">RAG Orchestrator</text>

      <!-- Gemini API -->
      <rect x="440" y="34" width="100" height="56" rx="10" fill="rgba(129, 140, 248, 0.16)" stroke="#818cf8" stroke-opacity="0.8" />
      <text x="490" y="58" text-anchor="middle" fill="#f1f5f9" font-size="11" font-weight="700" font-family="Inter, sans-serif">Gemini API</text>
      <text x="490" y="74" text-anchor="middle" fill="#c7d2fe" font-size="9.5" font-family="JetBrains Mono, monospace">Resolution LLM</text>

      <!-- Arrows -->
      <line x1="122" y1="62" x2="152" y2="62" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ra)" />
      <line x1="260" y1="62" x2="290" y2="62" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ra)" />
      <line x1="408" y1="62" x2="436" y2="62" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#arrow-ra)" />

      <!-- Bottom Data Layer -->
      <rect x="116" y="124" width="156" height="46" rx="10" fill="rgba(56, 189, 248, 0.1)" stroke="#38bdf8" stroke-opacity="0.5" />
      <text x="194" y="145" text-anchor="middle" fill="#f1f5f9" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">PostgreSQL</text>
      <text x="194" y="160" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="JetBrains Mono, monospace">Users &amp; Ticket State</text>

      <rect x="300" y="124" width="166" height="46" rx="10" fill="rgba(52, 211, 153, 0.1)" stroke="#34d399" stroke-opacity="0.55" />
      <text x="383" y="145" text-anchor="middle" fill="#f1f5f9" font-size="10.5" font-weight="700" font-family="Inter, sans-serif">PGVector Store</text>
      <text x="383" y="160" text-anchor="middle" fill="#34d399" font-size="9" font-family="JetBrains Mono, monospace">Embeddings &amp; Retrieval</text>

      <line x1="208" y1="90" x2="198" y2="122" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3 3" />
      <line x1="351" y1="90" x2="375" y2="122" stroke="#34d399" stroke-width="1.3" stroke-dasharray="3 3" />
    </svg>
  `;
}

export function getProjectGraphic(id) {
  const graphics = {
    'log-intelligent-service': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <rect x="18" y="20" width="140" height="8" rx="4" fill="#334155" />
        <rect x="18" y="36" width="185" height="8" rx="4" fill="#38bdf8" fill-opacity="0.45" />
        <rect x="18" y="52" width="120" height="8" rx="4" fill="#334155" />
        <rect x="18" y="68" width="165" height="8" rx="4" fill="#f59e0b" fill-opacity="0.7" />
        <rect x="18" y="84" width="148" height="8" rx="4" fill="#34d399" fill-opacity="0.5" />
        <circle cx="256" cy="55" r="28" fill="rgba(56, 189, 248, 0.14)" stroke="#38bdf8" stroke-width="1.8" />
        <path d="M244 55 L252 63 L268 47" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `,
    'chat-with-pdf': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <rect x="34" y="20" width="56" height="70" rx="8" fill="rgba(129, 140, 248, 0.18)" stroke="#818cf8" stroke-width="1.5" />
        <text x="62" y="52" text-anchor="middle" fill="#c7d2fe" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace">PDF</text>
        <line x1="46" y1="64" x2="78" y2="64" stroke="#818cf8" stroke-width="2" stroke-opacity="0.6" />
        <line x1="46" y1="74" x2="70" y2="74" stroke="#818cf8" stroke-width="2" stroke-opacity="0.6" />
        <path d="M106 55 L154 55" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" />
        <circle cx="130" cy="55" r="5" fill="#38bdf8" />
        <rect x="168" y="24" width="120" height="32" rx="10" fill="rgba(56, 189, 248, 0.16)" stroke="#38bdf8" stroke-width="1.5" />
        <text x="228" y="44" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="Inter, sans-serif">GPT-3.5 Q&amp;A</text>
        <rect x="184" y="64" width="104" height="26" rx="8" fill="rgba(52, 211, 153, 0.14)" stroke="#34d399" stroke-width="1.3" />
        <text x="236" y="81" text-anchor="middle" fill="#34d399" font-size="9.5" font-family="JetBrains Mono, monospace">Semantic Match</text>
      </svg>
    `,
    'air-pollution': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <circle cx="72" cy="55" r="30" fill="none" stroke="#38bdf8" stroke-opacity="0.25" stroke-width="1.5" />
        <circle cx="72" cy="55" r="20" fill="none" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.5" />
        <circle cx="72" cy="55" r="9" fill="#38bdf8" />
        <path d="M126 80 Q158 30 192 58 T258 32 T296 46" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="192" cy="58" r="4" fill="#34d399" />
        <circle cx="258" cy="32" r="4" fill="#38bdf8" />
        <text x="210" y="92" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="JetBrains Mono, monospace">IoT Telemetry → AQI Forecast</text>
      </svg>
    `,
    'sentiment-analysis': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <rect x="34" y="64" width="38" height="24" rx="5" fill="#ef4444" fill-opacity="0.65" />
        <rect x="86" y="46" width="38" height="42" rx="5" fill="#f59e0b" fill-opacity="0.65" />
        <rect x="138" y="24" width="38" height="64" rx="5" fill="#34d399" fill-opacity="0.78" />
        <text x="53" y="100" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="JetBrains Mono, monospace">NEG</text>
        <text x="105" y="100" text-anchor="middle" fill="#94a3b8" font-size="8.5" font-family="JetBrains Mono, monospace">NEU</text>
        <text x="157" y="100" text-anchor="middle" fill="#34d399" font-size="8.5" font-family="JetBrains Mono, monospace">POS</text>
        <path d="M204 56 C220 26, 236 86, 252 50 C266 20, 282 72, 296 44" fill="none" stroke="#38bdf8" stroke-width="2.3" stroke-linecap="round" />
      </svg>
    `,
    'face-recognition': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <path d="M116 26 L116 18 L128 18 M192 18 L204 18 L204 26 M116 84 L116 92 L128 92 M192 92 L204 92 L204 84" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="160" cy="48" r="16" fill="rgba(56, 189, 248, 0.16)" stroke="#818cf8" stroke-width="1.6" />
        <path d="M136 82 C136 68, 184 68, 184 82" fill="rgba(56, 189, 248, 0.16)" stroke="#818cf8" stroke-width="1.6" />
        <line x1="112" y1="55" x2="208" y2="55" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4 3" />
        <circle cx="252" cy="55" r="16" fill="rgba(52, 211, 153, 0.15)" stroke="#34d399" stroke-width="1.5" />
        <path d="M245 55 L250 60 L260 49" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" />
      </svg>
    `,
    'credit-card-dashboard': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <rect x="24" y="24" width="112" height="62" rx="10" fill="rgba(129, 140, 248, 0.18)" stroke="#818cf8" stroke-width="1.5" />
        <rect x="36" y="38" width="22" height="15" rx="3" fill="#fbbf24" fill-opacity="0.85" />
        <rect x="36" y="66" width="70" height="6" rx="3" fill="#94a3b8" fill-opacity="0.6" />
        <rect x="162" y="54" width="22" height="32" rx="4" fill="#38bdf8" fill-opacity="0.6" />
        <rect x="194" y="40" width="22" height="46" rx="4" fill="#818cf8" fill-opacity="0.7" />
        <rect x="226" y="28" width="22" height="58" rx="4" fill="#34d399" fill-opacity="0.8" />
        <rect x="258" y="46" width="22" height="40" rx="4" fill="#38bdf8" fill-opacity="0.75" />
      </svg>
    `,
    'job-market-eda': `
      <svg viewBox="0 0 320 110" class="mini-graphic" aria-hidden="true">
        <rect width="320" height="110" rx="10" fill="rgba(15, 23, 42, 0.65)" />
        <line x1="34" y1="86" x2="154" y2="86" stroke="#475569" stroke-width="1.5" />
        <line x1="34" y1="22" x2="34" y2="86" stroke="#475569" stroke-width="1.5" />
        <circle cx="54" cy="72" r="4.5" fill="#38bdf8" />
        <circle cx="76" cy="56" r="6" fill="#818cf8" />
        <circle cx="102" cy="62" r="5" fill="#34d399" />
        <circle cx="122" cy="36" r="7" fill="#38bdf8" />
        <circle cx="142" cy="28" r="5" fill="#34d399" />
        <rect x="180" y="28" width="110" height="10" rx="5" fill="#38bdf8" fill-opacity="0.7" />
        <rect x="180" y="48" width="84" height="10" rx="5" fill="#818cf8" fill-opacity="0.7" />
        <rect x="180" y="68" width="96" height="10" rx="5" fill="#34d399" fill-opacity="0.7" />
      </svg>
    `
  };

  return graphics[id] || '';
}
