import { TemperatureControlDiagram } from "./TemperatureControlDiagram";
import { TrafficSequenceDiagram } from "./TrafficSequenceDiagram";
import { SmokeDetectionDiagram } from "./SmokeDetectionDiagram";
import { ScannerArchitectureDiagram } from "./ScannerArchitectureDiagram";

export function PcbWorkflowDiagram() {
  const steps = [
    { title: "What the board needed", detail: "MCU, two stepper drivers, display, and power" },
    { title: "Schematic", detail: "Drawn in KiCad and Eagle" },
    { title: "Simulation", detail: "Checked in Multisim and LTspice" },
    { title: "Revision", detail: "First sheet redrawn so the nets could be checked" },
    { title: "Pin check", detail: "DRV8825 connector pins compared with the sheet" },
    { title: "On the scanner", detail: "Same drive circuit on the scanner control board" },
  ];

  return (
    <div className="schematic-frame rounded-lg p-4 sm:p-6">
      <div className="panel-label mb-4">Electrical Design Workflow</div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded border border-border bg-surface p-4">
            <div className="font-mono text-xs text-blue">STAGE {index + 1}</div>
            <div className="display-font mt-1 text-lg font-semibold text-navy">{step.title}</div>
            <p className="mt-1 text-sm text-ink-soft">{step.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectDiagram({
  type,
}: {
  type?: "temperature" | "traffic" | "smoke" | "scanner" | "pcb";
}) {
  if (type === "temperature") return <TemperatureControlDiagram />;
  if (type === "traffic") return <TrafficSequenceDiagram />;
  if (type === "smoke") return <SmokeDetectionDiagram />;
  if (type === "scanner") return <ScannerArchitectureDiagram />;
  if (type === "pcb") return <PcbWorkflowDiagram />;
  return null;
}
