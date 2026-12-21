export function SmokeDetectionDiagram() {
  return (
    <div className="schematic-frame overflow-x-auto rounded-lg p-4 sm:p-6">
      <div className="panel-label mb-4">Signal Flow: Smoke and Flame Detection</div>
      <svg
        viewBox="0 0 900 260"
        className="h-auto w-full min-w-[640px]"
        role="img"
        aria-label="Smoke and flame detection signal flow from sensors through microcontroller to alerts"
      >
        <defs>
          <marker id="arrow2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#2a5f87" />
          </marker>
        </defs>

        <rect x="20" y="40" width="140" height="70" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="90" y="70" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="600">Smoke Sensor</text>
        <text x="90" y="90" textAnchor="middle" fill="#5c6b7e" fontSize="11">Particulate / gas</text>

        <rect x="20" y="150" width="140" height="70" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="90" y="180" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="600">Flame Sensor</text>
        <text x="90" y="200" textAnchor="middle" fill="#5c6b7e" fontSize="11">Optical / IR band</text>

        <line x1="160" y1="75" x2="230" y2="120" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow2)" />
        <line x1="160" y1="185" x2="230" y2="140" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow2)" />

        <rect x="230" y="80" width="200" height="100" rx="4" fill="#f3f6f9" stroke="#1b2a3d" strokeWidth="2" />
        <text x="330" y="115" textAnchor="middle" fill="#1b2a3d" fontSize="14" fontWeight="700">Arduino Controller</text>
        <text x="330" y="138" textAnchor="middle" fill="#5c6b7e" fontSize="12">Sample inputs</text>
        <text x="330" y="158" textAnchor="middle" fill="#5c6b7e" fontSize="12">Evaluate detection logic</text>

        <line x1="430" y1="130" x2="500" y2="130" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow2)" />

        <rect x="500" y="40" width="160" height="70" rx="4" fill="#fff" stroke="#2f6b4f" strokeWidth="2" />
        <text x="580" y="70" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="600">LED Indicator</text>
        <text x="580" y="90" textAnchor="middle" fill="#5c6b7e" fontSize="11">Visual alarm output</text>

        <rect x="500" y="150" width="160" height="70" rx="4" fill="#fff" stroke="#8a6a2b" strokeWidth="2" />
        <text x="580" y="180" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="600">Piezo Buzzer</text>
        <text x="580" y="200" textAnchor="middle" fill="#5c6b7e" fontSize="11">Audible alarm output</text>

        <line x1="430" y1="110" x2="500" y2="75" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow2)" />
        <line x1="430" y1="150" x2="500" y2="185" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow2)" />

        <rect x="700" y="80" width="180" height="100" rx="4" fill="#d7e6f2" stroke="#2a5f87" />
        <text x="790" y="115" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Electrical Focus</text>
        <text x="790" y="138" textAnchor="middle" fill="#3d4a5c" fontSize="11">Power, Signal, GND</text>
        <text x="790" y="158" textAnchor="middle" fill="#3d4a5c" fontSize="11">GPIO mapping</text>
        <text x="790" y="178" textAnchor="middle" fill="#3d4a5c" fontSize="11">Load driving</text>
      </svg>
    </div>
  );
}
