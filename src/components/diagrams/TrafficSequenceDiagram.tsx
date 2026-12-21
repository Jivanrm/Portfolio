export function TrafficSequenceDiagram() {
  const phases = [
    { name: "Phase A Green", detail: "Approach A proceed", color: "#2f6b4f" },
    { name: "Phase A Yellow", detail: "Clearance interval", color: "#8a6a2b" },
    { name: "All Red", detail: "Interlock / safety", color: "#8b3a3a" },
    { name: "Phase B Green", detail: "Approach B proceed", color: "#2f6b4f" },
    { name: "Phase B Yellow", detail: "Clearance interval", color: "#8a6a2b" },
    { name: "Cycle Reset", detail: "Return to Phase A", color: "#2a5f87" },
  ];

  return (
    <div className="schematic-frame rounded-lg p-4 sm:p-6">
      <div className="panel-label mb-4">PLC Sequential Control: Traffic Phases</div>
      <div className="grid gap-3 md:grid-cols-3">
        {phases.map((phase, index) => (
          <div
            key={phase.name}
            className="relative rounded border border-border bg-surface p-4"
          >
            <div className="mb-2 flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ background: phase.color }}
                aria-hidden
              />
              <span className="font-mono text-xs text-muted">STEP {index + 1}</span>
            </div>
            <div className="display-font text-lg font-semibold text-navy">{phase.name}</div>
            <p className="mt-1 text-sm text-ink-soft">{phase.detail}</p>
            <p className="mt-2 font-mono text-[11px] text-blue">TON dwell, then done bit advances</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Ladder timers (TON) hold each phase. Done bits unlock the next rung set. Interlocks
        prevent conflicting green outputs on opposing approaches.
      </p>
    </div>
  );
}
