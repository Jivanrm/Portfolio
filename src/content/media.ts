/**
 * Media registry. Update paths here when adding or reassigning project assets.
 * Place new files under public/media/<project-folder>/ then reference them below.
 * Files that cannot be confidently assigned belong in public/media/unassigned/.
 */

export type MediaItem = {
  src: string;
  alt: string;
  type: "image" | "video";
  caption?: string;
};

export const projectMedia = {
  "temperature-controlled-ac": {
    images: [
      {
        src: "/media/temperature-controlled-ac/cover.jpg",
        alt: "Illustration of a temperature control loop with PLC terminals, a probe, and a cooling fan",
        type: "image" as const,
        caption: "System illustration of the setpoint loop: temperature into the controller, cooling as the output.",
      },
    ],
    videos: [] as MediaItem[],
    note: null as string | null,
  },
  "plc-traffic-control": {
    images: [
      {
        src: "/media/plc-traffic-control/cover.jpg",
        alt: "Illustration of a signal gantry and a roadside controller cabinet at night",
        type: "image" as const,
        caption: "System illustration of timed phases: green, yellow clearance, and the opposing red held by the interlock.",
      },
    ],
    videos: [] as MediaItem[],
    note: null as string | null,
  },
  "smoke-flame-detection": {
    images: [
      {
        src: "/media/smoke-flame-detection/electrical-work.jpg",
        alt: "Arduino based smoke and flame detection prototype with breadboard wiring, sensors, LED, and buzzer",
        type: "image" as const,
        caption:
          "Hardware prototype with the microcontroller connected to smoke and flame sensing modules, an indicator LED, and an audible alert on a breadboard.",
      },
      {
        src: "/media/smoke-flame-detection/hardware-prototype.jpg",
        alt: "Close up of Arduino MKR class board connected to sensor breadboard circuit",
        type: "image" as const,
        caption:
          "Controller and I/O wiring for the detection system, showing sensor modules and discrete output devices.",
      },
    ],
    videos: [
      {
        src: "/media/smoke-flame-detection/sensor-demo.mp4",
        alt: "Smoke and flame sensor system demonstration video",
        type: "video" as const,
        caption: "Demo of sensor response and system behavior during testing.",
      },
    ],
    note: null as string | null,
  },
  "pcb-development": {
    images: [
      {
        src: "/media/pcb-development/motor-control-schematic.jpg",
        alt: "Detailed electrical schematic with microcontroller, DRV8825 motor drivers, regulators, and OLED",
        type: "image" as const,
        caption:
          "Final motor-drive sheet: MKR 1000 WiFi socket, two DRV8825 channels, 74HC595, regulators, and a separate motor return.",
      },
      {
        src: "/media/pcb-development/draft-schematic.jpg",
        alt: "Initial and final PCB schematic comparison from design presentation",
        type: "image" as const,
        caption:
          "The revision pass: the first sheet beside the cleaned schematic.",
      },
    ],
    videos: [] as MediaItem[],
    note: null as string | null,
  },
  "3d-object-scanner": {
    images: [
      {
        src: "/media/3d-object-scanner/hardware.jpg",
        alt: "Assembled Raspberry Pi based 3D object scanner with vertical axis, turntable, PCB, and OLED",
        type: "image" as const,
        caption:
          "Complete scanner hardware with vertical ToF sensing axis, rotating turntable, custom control PCB, motor drivers, and OLED interface.",
      },
      {
        src: "/media/3d-object-scanner/usage-flowchart.jpg",
        alt: "3D object scanner usage flowchart from hardware acquisition to STL mesh generation",
        type: "image" as const,
        caption:
          "End to end workflow from IR/ToF acquisition and data transfer through point cloud processing, mesh generation, and STL output.",
      },
      {
        src: "/media/3d-object-scanner/motor-driver-schematic.jpg",
        alt: "Motor driver and microcontroller schematic related to scanner motion control hardware",
        type: "image" as const,
        caption:
          "Related motion control schematic showing stepper driver interfaces, power regulation, and microcontroller connections used in hardware development.",
      },
    ],
    videos: [] as MediaItem[],
    note: null as string | null,
  },
} as const;

export type ProjectSlug = keyof typeof projectMedia;
