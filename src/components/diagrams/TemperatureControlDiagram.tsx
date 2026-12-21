export function TemperatureControlDiagram() {
  return (
    <div className="schematic-frame overflow-x-auto rounded-lg p-4 sm:p-6">
      <div className="panel-label mb-4">Control Sequence: Temperature Loop</div>
      <svg
        viewBox="0 0 920 340"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Temperature control system block diagram showing sensor to PLC to cooling output"
      >
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#2a5f87" />
          </marker>
        </defs>

        <rect x="20" y="110" width="150" height="90" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="95" y="145" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="600">Temperature</text>
        <text x="95" y="165" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="600">Sensor</text>
        <text x="95" y="185" textAnchor="middle" fill="#5c6b7e" fontSize="11">Process Variable</text>

        <line x1="170" y1="155" x2="230" y2="155" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="200" y="145" textAnchor="middle" fill="#2a5f87" fontSize="11">Input</text>

        <rect x="230" y="70" width="280" height="170" rx="4" fill="#f3f6f9" stroke="#1b2a3d" strokeWidth="2" />
        <text x="370" y="95" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="700">ControlLogix</text>
        <text x="370" y="115" textAnchor="middle" fill="#5c6b7e" fontSize="11">RSLogix 5000 / Ladder Logic</text>

        <rect x="250" y="130" width="110" height="50" rx="3" fill="#fff" stroke="#3474a3" />
        <text x="305" y="150" textAnchor="middle" fill="#1b2a3d" fontSize="12">Read PV</text>
        <text x="305" y="168" textAnchor="middle" fill="#5c6b7e" fontSize="10">Scan Input</text>

        <rect x="380" y="130" width="110" height="50" rx="3" fill="#fff" stroke="#3474a3" />
        <text x="435" y="150" textAnchor="middle" fill="#1b2a3d" fontSize="12">Compare SP</text>
        <text x="435" y="168" textAnchor="middle" fill="#5c6b7e" fontSize="10">Setpoint Logic</text>

        <line x1="360" y1="155" x2="380" y2="155" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow)" />

        <rect x="250" y="195" width="240" height="28" rx="3" fill="#d7e6f2" stroke="#2a5f87" />
        <text x="370" y="214" textAnchor="middle" fill="#1b2a3d" fontSize="12">If PV &gt; SP, energize cooling output</text>

        <line x1="510" y1="155" x2="570" y2="155" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="540" y="145" textAnchor="middle" fill="#2a5f87" fontSize="11">Output</text>

        <rect x="570" y="110" width="150" height="90" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="645" y="145" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="600">Cooling /</text>
        <text x="645" y="165" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="600">AC Actuation</text>
        <text x="645" y="185" textAnchor="middle" fill="#5c6b7e" fontSize="11">Field Device</text>

        <path d="M645 200 L645 270 L95 270 L95 200" fill="none" stroke="#9aabbc" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrow)" />
        <text x="370" y="295" textAnchor="middle" fill="#5c6b7e" fontSize="12">Process feedback: temperature changes as cooling responds</text>

        <rect x="760" y="40" width="140" height="120" rx="4" fill="#fff" stroke="#c8d2de" />
        <text x="830" y="65" textAnchor="middle" fill="#1b2a3d" fontSize="12" fontWeight="700">Scan Cycle</text>
        <text x="830" y="88" textAnchor="middle" fill="#5c6b7e" fontSize="11">1. Read inputs</text>
        <text x="830" y="108" textAnchor="middle" fill="#5c6b7e" fontSize="11">2. Solve ladder</text>
        <text x="830" y="128" textAnchor="middle" fill="#5c6b7e" fontSize="11">3. Update outputs</text>
        <text x="830" y="148" textAnchor="middle" fill="#5c6b7e" fontSize="11">4. Repeat</text>
      </svg>
    </div>
  );
}
