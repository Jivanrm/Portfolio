export function ScannerArchitectureDiagram() {
  return (
    <div className="schematic-frame overflow-x-auto rounded-lg p-4 sm:p-6">
      <div className="panel-label mb-4">System Architecture: 3D Object Scanner</div>
      <svg
        viewBox="0 0 960 320"
        className="h-auto w-full min-w-[700px]"
        role="img"
        aria-label="3D scanner architecture from ToF sensing and motors through compute to mesh output"
      >
        <defs>
          <marker id="arrow3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#2a5f87" />
          </marker>
        </defs>

        <rect x="20" y="30" width="180" height="120" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="110" y="60" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Sensing Axis</text>
        <text x="110" y="85" textAnchor="middle" fill="#3d4a5c" fontSize="12">VL53L4CD ToF</text>
        <text x="110" y="105" textAnchor="middle" fill="#3d4a5c" fontSize="12">NEMA 17 + lead screw</text>
        <text x="110" y="125" textAnchor="middle" fill="#5c6b7e" fontSize="11">Vertical positioning</text>

        <rect x="20" y="180" width="180" height="100" rx="4" fill="#fff" stroke="#2a5f87" strokeWidth="2" />
        <text x="110" y="215" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Turntable Axis</text>
        <text x="110" y="240" textAnchor="middle" fill="#3d4a5c" fontSize="12">NEMA 17 rotation</text>
        <text x="110" y="260" textAnchor="middle" fill="#5c6b7e" fontSize="11">Angular sampling</text>

        <line x1="200" y1="90" x2="260" y2="130" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow3)" />
        <line x1="200" y1="230" x2="260" y2="170" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow3)" />

        <rect x="260" y="90" width="200" height="120" rx="4" fill="#f3f6f9" stroke="#1b2a3d" strokeWidth="2" />
        <text x="360" y="120" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Control PCB</text>
        <text x="360" y="145" textAnchor="middle" fill="#3d4a5c" fontSize="12">DRV8825 drivers</text>
        <text x="360" y="165" textAnchor="middle" fill="#3d4a5c" fontSize="12">OLED + buttons</text>
        <text x="360" y="185" textAnchor="middle" fill="#5c6b7e" fontSize="11">STEP / DIR / power</text>

        <line x1="460" y1="150" x2="520" y2="150" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow3)" />

        <rect x="520" y="90" width="180" height="120" rx="4" fill="#fff" stroke="#1b2a3d" strokeWidth="2" />
        <text x="610" y="125" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Raspberry Pi</text>
        <text x="610" y="150" textAnchor="middle" fill="#3d4a5c" fontSize="12">Motion + acquisition</text>
        <text x="610" y="170" textAnchor="middle" fill="#3d4a5c" fontSize="12">Data packaging</text>
        <text x="610" y="190" textAnchor="middle" fill="#5c6b7e" fontSize="11">Network transfer</text>

        <line x1="700" y1="150" x2="760" y2="150" stroke="#2a5f87" strokeWidth="2" markerEnd="url(#arrow3)" />

        <rect x="760" y="60" width="180" height="180" rx="4" fill="#d7e6f2" stroke="#2a5f87" strokeWidth="2" />
        <text x="850" y="95" textAnchor="middle" fill="#1b2a3d" fontSize="13" fontWeight="700">Processing</text>
        <text x="850" y="120" textAnchor="middle" fill="#3d4a5c" fontSize="12">Flask API</text>
        <text x="850" y="142" textAnchor="middle" fill="#3d4a5c" fontSize="12">XYZ point cloud</text>
        <text x="850" y="164" textAnchor="middle" fill="#3d4a5c" fontSize="12">Open3D / MeshLab</text>
        <text x="850" y="186" textAnchor="middle" fill="#3d4a5c" fontSize="12">STL mesh output</text>
        <text x="850" y="215" textAnchor="middle" fill="#5c6b7e" fontSize="11">Hardware to geometry</text>
      </svg>
    </div>
  );
}
