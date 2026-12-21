export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: { name: string; where: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "electrical",
    title: "Electrical design",
    description:
      "Schematic capture, motor-drive electronics, and the split between logic power and motor current.",
    skills: [
      {
        name: "Schematic capture in KiCad and Eagle",
        where: "Motor-control sheets",
      },
      {
        name: "Multisim, LTspice, and Fritzing",
        where: "Circuit checks before the revision",
      },
      {
        name: "DRV8825 stepper drivers, STEP / DIR / enable",
        where: "Schematic and scanner",
      },
      {
        name: "74HC595 output expansion",
        where: "Motor-control schematic",
      },
      {
        name: "Separate logic and motor return, GNDPWR",
        where: "Motor-control schematic",
      },
    ],
  },
  {
    id: "embedded",
    title: "Embedded systems",
    description:
      "Microcontrollers, motors, and the programs that run them.",
    skills: [
      {
        name: "Arduino MKR firmware",
        where: "Smoke and flame prototype",
      },
      {
        name: "Raspberry Pi and Python",
        where: "3D scanner",
      },
      {
        name: "NEMA 17 motion and DRV8825 drive",
        where: "Scanner",
      },
      {
        name: "Point cloud to mesh, Open3D and PyMeshLab",
        where: "Scanner",
      },
      {
        name: "C, Linux, and TCP/IP",
        where: "Coursework and system work",
      },
    ],
  },
  {
    id: "instrumentation",
    title: "Instrumentation",
    description:
      "Sensors I wired and checked on the bench.",
    skills: [
      {
        name: "Infrared temperature sensing",
        where: "ControlLogix temperature loop",
      },
      {
        name: "Smoke and flame modules, threshold tuning",
        where: "Arduino MKR prototype",
      },
      {
        name: "VL53L4CD time-of-flight distance",
        where: "Senior design scanner",
      },
      {
        name: "Breadboard power, ground, and signal wiring",
        where: "Smoke and flame prototype",
      },
    ],
  },
  {
    id: "plc",
    title: "Control systems",
    description:
      "Ladder for a temperature loop and a timed sequence, checked online against the outputs.",
    skills: [
      {
        name: "RSLogix 5000 on ControlLogix",
        where: "Temperature loop",
      },
      {
        name: "Ladder logic, tags, and I/O addresses",
        where: "Temperature lab",
      },
      {
        name: "TON timers and phase sequencing",
        where: "Traffic lab",
      },
      {
        name: "Interlocks against conflicting outputs",
        where: "Traffic lab",
      },
      {
        name: "Online monitoring and download",
        where: "Both PLC labs",
      },
    ],
  },
];

export const courseworkTools = [
  "Multisim",
  "LTspice",
  "Fritzing",
  "MATLAB",
  "C",
  "Linux",
  "Autodesk Fusion",
  "Modbus",
  "TCP/IP",
];
