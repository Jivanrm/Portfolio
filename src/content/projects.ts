import { projectMedia, type ProjectSlug } from "./media";

export type ProjectCategory =
  | "plc-controls"
  | "instrumentation"
  | "electrical"
  | "embedded";

export type ProjectSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  subtitle: string;
  priority?: boolean;
  secondary?: boolean;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  result: string;
  context: string;
  sheet: string;
  period: string;
  facts: ProjectFact[];
  technologies: string[];
  sections: ProjectSection[];
  team?: string;
  mentor?: string;
  diagram?: "temperature" | "traffic" | "smoke" | "scanner" | "pcb";
};

export const projects: Project[] = [
  {
    slug: "temperature-controlled-ac",
    title: "Temperature Controlled Cooling System",
    subtitle: "ControlLogix, infrared sensing, and relay-switched cooling",
    priority: true,
    category: "plc-controls",
    categoryLabel: "PLC and Process Control",
    summary:
      "A ControlLogix reads an infrared temperature sensor, compares it with a setpoint in RSLogix 5000, and switches cooling through relays.",
    result:
      "Online, the cooling relays came on past the setpoint and dropped out when the reading returned inside the band.",
    context:
      "ControlLogix setpoint loop. An infrared temperature sensor, ladder compare, and relay-switched cooling.",
    sheet: "CTRL-01",
    period: "Jan 2025 – Apr 2025",
    facts: [
      { label: "Controller", value: "Allen-Bradley ControlLogix, RSLogix 5000" },
      { label: "Input", value: "Infrared temperature sensor on an assigned input" },
      { label: "Logic", value: "Setpoint compare with status bits, edited online" },
      { label: "Output", value: "Relays switch cooling on above the band and off inside it" },
    ],
    technologies: [
      "Allen-Bradley ControlLogix",
      "RSLogix 5000",
      "Ladder Logic",
      "Infrared temperature sensor",
      "Digital / analog I/O",
      "Setpoint control",
    ],
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "The lab station had to hold a temperature band. An infrared sensor measured the temperature. A ControlLogix compared that reading with a setpoint in RSLogix 5000 and turned cooling on or off through relays.",
          "If the reading goes above the band, the cooling relays turn on. When the reading comes back inside the band, the relays turn off.",
        ],
      },
      {
        title: "I/O and ladder",
        paragraphs: [
          "The sensor is wired to an input. The program has a tag for the measured temperature, a tag for the setpoint, and bits that show whether cooling is on. Each scan reads the input, compares it with the setpoint, and writes the relay output.",
          "Before downloading, I checked the commons, the channel addresses, and which tag belonged to which terminal. A correct rung still fails if the wire is on a different point. The indicator lights follow the same coils, so I could compare the lights with the tags while online.",
        ],
        bullets: [
          "Input: infrared temperature into a process-value tag",
          "Logic: setpoint compare and cooling-status bits",
          "Output: relays for the cooling equipment, plus status indicators",
        ],
      },
      {
        title: "Testing",
        paragraphs: [
          "The first online run failed because of addressing. The sensor value showed up in the wrong tag, or the tag did not match the terminal I had wired. I fixed the map and checked that the temperature tag moved when I changed the temperature at the sensor, before I trusted the relays.",
          "The next problem was chatter. When the reading sat on the setpoint, the relay clicked on and off. I used separate turn-on and turn-off conditions so the coil would not hunt. After that, cooling came on above the setpoint and stayed off once the reading was back inside the band. I checked the relays and the input and output lights on the controller, not only the numbers on the screen.",
        ],
      },
    ],
    diagram: "temperature",
  },
  {
    slug: "plc-traffic-control",
    title: "PLC Traffic Signal Controller",
    subtitle: "Sequential control, timers, and discrete I/O",
    category: "plc-controls",
    categoryLabel: "PLC and Sequential Control",
    summary:
      "Ladder logic steps a traffic signal through timed phases and keeps opposing greens off.",
    result:
      "Online test held the phase order, the dwell times, and the interlock. Opposing greens did not come on together.",
    context:
      "Allen-Bradley sequence. Timed phases, a yellow clearance, and an interlock that keeps opposing greens off.",
    sheet: "CTRL-02",
    period: "Sequential control lab",
    facts: [
      { label: "Controller", value: "Allen-Bradley ladder logic" },
      { label: "Timing", value: "TON presets set the dwell of each phase" },
      { label: "Interlock", value: "Opposing green coils cannot energize together" },
      { label: "Outputs", value: "Red, yellow, and green for each approach" },
    ],
    technologies: [
      "Allen-Bradley PLC",
      "Ladder Logic",
      "Digital inputs and outputs",
      "Timers / sequential control",
    ],
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "The program steps a signal through green, yellow, and red. Each color stays on for a set time. Two opposing greens are not allowed on at the same time.",
          "The sequence is Allen-Bradley ladder. A timer finishes, the done bit starts the next step, and an interlock keeps the conflicting green off.",
        ],
      },
      {
        title: "Timers, outputs, and the interlock",
        paragraphs: [
          "Each phase is a step. A TON holds that step for its preset, and the done bit starts the next step. Yellow is the clearance between the two greens. At the end of the cycle the logic goes back to the first phase.",
          "Discrete outputs drive red, yellow, and green for each direction. Changing a timer preset changes how long that light stays on. The interlock is a condition on the other green: that coil cannot turn on while the first direction is still green.",
        ],
        bullets: [
          "TON presets set the dwell of green, yellow, and red",
          "Done bits advance the phase and wrap back to the start",
          "Interlock blocks opposing green coils",
          "Discrete outputs map one-to-one with the lamp colors",
        ],
      },
      {
        title: "Online test",
        paragraphs: [
          "I downloaded the program and watched it run. The lamp matched the active step, the time matched the preset, no phase was skipped, and the two greens were never on in the same scan. The easy place to break it was the done-bit chain: a late seal skipped a step or stuck on the previous one.",
          "The version I demonstrated ran a full cycle in order and kept the conflicting greens off.",
        ],
      },
    ],
    diagram: "traffic",
  },
  {
    slug: "smoke-flame-detection",
    title: "Smoke and Flame Detection System",
    subtitle: "Sensor interfacing, embedded control, and alert outputs",
    category: "instrumentation",
    categoryLabel: "Instrumentation and Embedded Control",
    summary:
      "Breadboard alarm on an Arduino MKR. Smoke and flame modules drive an LED and a piezo buzzer.",
    result:
      "Idle stayed quiet. A controlled stimulus turned the LED and buzzer on. Removing it turned them off. The demo video is on this page.",
    context:
      "Local alarm on an Arduino MKR. Two sensors, a threshold compare, and both a lamp and a buzzer.",
    sheet: "INST-01",
    period: "Aug 2025 – Dec 2025",
    facts: [
      { label: "Controller", value: "Arduino MKR, SAMD21" },
      { label: "Inputs", value: "Smoke module and flame module" },
      { label: "Outputs", value: "LED with a series resistor, piezo buzzer" },
      { label: "Test", value: "Idle quiet, alarm on stimulus, clear when removed" },
    ],
    technologies: [
      "Arduino (MKR class board)",
      "Smoke detection sensor",
      "Flame detection sensor",
      "LED indicator",
      "Piezo buzzer",
      "Breadboard prototyping",
      "Embedded firmware",
    ],
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "The prototype watches a smoke module and a flame module and turns on an LED and a buzzer when either one trips. The controller is an Arduino MKR, which uses a SAMD21.",
          "It is a local alarm only. There is no network or remote notification. The firmware reads the two sensors, compares them with set levels, and drives the LED and the buzzer.",
        ],
        bullets: [
          "Smoke module on its own input",
          "Flame module on a separate input",
          "LED through a series resistor",
          "Piezo buzzer as the audible load",
        ],
      },
      {
        title: "Circuit",
        paragraphs: [
          "Each module needs power, ground, and a signal back to the MKR. I built that on a breadboard. The LED has a series resistor. The buzzer is on its own output, so a problem with the LED does not turn off the sound.",
          "The MKR supplies the modules. Before I trusted a reading I checked that each module had power and that the signal wire was on the pin the sketch was reading. The photos are that breadboard.",
        ],
      },
      {
        title: "Threshold, calibration, and test",
        paragraphs: [
          "The firmware loops, reads both sensors, and compares them with alarm levels. An alarm turns the LED and the buzzer on together. When both readings fall back through a lower clear level, the outputs turn off. The lower level keeps the alarm from staying on after the smoke or flame is gone.",
          "The first thresholds were wrong. Too low, and the alarm stayed on from the normal reading. Too high, and a real test did nothing. I set the numbers from the idle reading and from a deliberate test until the alarm came on and then cleared. Several times the problem was a loose ground or the wrong pin, so I checked continuity before changing the threshold again.",
          "The video shows the three states: quiet at idle, alarm during the test, and quiet again after the test is removed.",
        ],
      },
    ],
    diagram: "smoke",
  },
  {
    slug: "pcb-development",
    title: "Electronic Circuit and PCB Design",
    subtitle: "Schematic capture, simulation, and board documentation",
    category: "electrical",
    categoryLabel: "Electrical and PCB Design",
    summary:
      "Schematic work for a dual-stepper controller: MKR 1000 WiFi socket, two DRV8825 drivers, a 74HC595, and point-of-load regulators.",
    result:
      "The first sheet was redrawn into a final schematic. The scanner control board uses this drive circuit.",
    context:
      "Motor-drive schematic for the scanner electronics: two DRV8825 channels, a 74HC595, and an MKR 1000 WiFi socket.",
    sheet: "ELEC-01",
    period: "Jan 2024 – Apr 2026",
    facts: [
      { label: "Controller", value: "Arduino MKR 1000 WiFi socket" },
      { label: "Drivers", value: "Two Pololu DRV8825 breakouts" },
      { label: "Support", value: "74HC595N, TSR-1-2450 regulators, OLED" },
      { label: "Capture", value: "KiCad and Eagle, checked in Multisim, LTspice, and Fritzing" },
    ],
    technologies: ["KiCad", "Eagle", "Multisim", "LTspice", "Fritzing", "DRV8825", "74HC595"],
    sections: [
      {
        title: "Why this circuit",
        paragraphs: [
          "Two stepper motors each need step, direction, and enable. The board also needs a display and a power layout where motor current does not share the logic ground. The MKR 1000 WiFi socket does not have a free pin for every driver signal, so the sheet adds a 74HC595 to make more outputs.",
          "I drew the circuit in KiCad and Eagle. While the parts were still moving, I checked voltages and currents in Multisim, LTspice, and Fritzing. Simulation did not replace the schematic.",
        ],
      },
      {
        title: "The circuit on the final sheet",
        paragraphs: [
          "The controller is an Arduino MKR 1000 WiFi socket. Two Pololu DRV8825 boards each drive one stepper, with STEP, DIR, and enable brought out. A 74HC595 on the SPI pins adds outputs so the display and the drivers are not fighting for the same pins. The OLED is on I2C, SDA and SCL.",
          "Two TSR-1-2450 regulators make the local supply rails. Motor return is labeled GNDPWR and kept separate from logic ground, so the motor current has its own path back to the supply.",
        ],
        bullets: [
          "MKR 1000 WiFi socket for GPIO, I2C, and SPI",
          "DRV8825 channel A and channel B, STEP / DIR / EN",
          "74HC595 for the driver signals the socket could not spare",
          "TSR-1-2450 regulators and a separate motor return, GNDPWR",
        ],
      },
      {
        title: "Revision",
        paragraphs: [
          "The first sheet had the right parts, but the nets were hard to follow. I redrew it so the pin names, power labels, and the two driver channels were easy to check. I compared the new sheet with the draft for a dropped net, and I checked the connector pins against the DRV8825 boards.",
          "This is the drive circuit for the scanner steppers. The scanner page shows the built board: drivers, display, buttons, and the wires out to both motors.",
        ],
      },
    ],
    diagram: "pcb",
  },
  {
    slug: "3d-object-scanner",
    title: "3D Object Scanner",
    subtitle: "Senior Design II: ToF sensing, stepper motion, and point clouds",
    category: "embedded",
    categoryLabel: "Embedded Systems and Motion Control",
    summary:
      "Senior Design II. A time-of-flight sensor on a lead screw and a turntable feed a point cloud that the software turns into a mesh.",
    result:
      "The rig moves on both axes, the VL53L4CD returns distance, and the pipeline produces a mesh from the captured points.",
    context: "Senior Design II with Riwaz and Prashant. Mentor: Dr. Aghili, PhD, PE.",
    sheet: "EMB-01",
    period: "Jan 2026 – Apr 2026",
    facts: [
      { label: "Team", value: "Jivan Mainali, Riwaz, and Prashant" },
      { label: "Motion", value: "NEMA 17, DRV8825, lead screw, and turntable" },
      { label: "Sense", value: "VL53L4CD distance paired with axis position" },
      { label: "Output", value: "XYZ point cloud to a mesh and STL" },
    ],
    technologies: [
      "Raspberry Pi",
      "VL53L4CD Time of Flight sensor",
      "NEMA 17 stepper motor",
      "DRV8825 motor driver",
      "OLED display",
      "Python",
      "Flask",
      "Open3D",
      "PyMeshLab",
      "Point cloud / STL generation",
    ],
    team: "Jivan Mainali, Riwaz, and Prashant",
    mentor: "Dr. Aghili, PhD, PE",
    sections: [
      {
        title: "What it does",
        paragraphs: [
          "Senior Design II was a machine that measures an object and saves the shape. A distance reading is stored with the height and rotation where it was taken. Those points become a mesh.",
        ],
      },
      {
        title: "Mechanics, electronics, and software",
        paragraphs: [
          "Two lead screws move the sensor up and down. A NEMA 17 and a DRV8825 drive that axis. A second motor turns the platter so the sensor sees the object all the way around. The board in the photo holds the drivers, an OLED, and the buttons. A cable runs from that board to both motors. STEP and DIR are logic signals. The DRV8825 boards supply the motor current on a separate supply.",
          "The sensor is a VL53L4CD. Each reading is saved with the height and the angle. A Raspberry Pi runs the motion and the sensor, then sends the points to a Flask service. Open3D and PyMeshLab turn the points into a mesh and an STL. The flowchart on this page is that path.",
        ],
        bullets: [
          "Vertical axis: lead screw, NEMA 17, DRV8825",
          "Rotary axis: turntable under the object",
          "Sense: VL53L4CD distance, tagged with both positions",
          "Compute: Python on the Pi, Flask, Open3D, PyMeshLab",
        ],
      },
      {
        title: "Checks",
        paragraphs: [
          "Direction and step count on both axes were checked before trusting a point cloud. A missed step or a reversed axis shifts every later point. The VL53L4CD was also checked against known distances so a bad range reading would not end up in the mesh.",
          "Large point sets made messy meshes until the reconstruction settings were tightened. The cable to the two motors had to stay connected through a full scan. The photo is the finished scanner. It moves on both axes, reads distance, and produces a mesh.",
        ],
      },
    ],
    diagram: "scanner",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getPrimaryProjects(): Project[] {
  const order = [
    "pcb-development",
    "3d-object-scanner",
    "smoke-flame-detection",
    "temperature-controlled-ac",
    "plc-traffic-control",
  ] as const;
  return order
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}

export function getProjectMedia(slug: ProjectSlug) {
  return projectMedia[slug];
}

export function getFeaturedProjects(): Project[] {
  const order = [
    "pcb-development",
    "3d-object-scanner",
    "smoke-flame-detection",
    "temperature-controlled-ac",
  ] as const;
  return order
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
}
